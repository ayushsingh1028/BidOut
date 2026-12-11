const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const { OAuth2Client } = require('google-auth-library');
const User = require('../models/User');
const Address = require('../models/Address');
const Product = require('../models/Product');
const { UserRole, UserStatus, ProductStatus } = require('../config/constants');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

const generateToken = (emailId) => {
  const secret = process.env.JWT_SECRET || '5367566B59703373367639792F423F4528482B4D6251655468576D5A71347437';
  return jwt.sign({ sub: emailId }, secret, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
};

const toUserDto = (userDoc, includeSeller = false) => {
  if (!userDoc) return null;
  const obj = userDoc.toJSON ? userDoc.toJSON() : { ...userDoc };
  if (!includeSeller) {
    delete obj.seller;
  } else if (obj.seller && typeof obj.seller === 'object') {
    obj.seller = toUserDto(obj.seller, false);
  }
  return obj;
};

// POST /api/user/admin/register
router.post('/admin/register', protect, authorize(UserRole.ROLE_ADMIN), async (req, res, next) => {
  try {
    const { emailId, password } = req.body || {};
    if (!emailId || !password) {
      return res.status(400).json({ success: false, responseMessage: 'missing input' });
    }

    const existingUser = await User.findOne({ emailId: emailId.toLowerCase(), status: UserStatus.ACTIVE });
    if (existingUser) {
      return res.status(400).json({ success: false, responseMessage: 'User already register with this Email' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    await User.create({
      emailId: emailId.toLowerCase(),
      password: hashedPassword,
      role: UserRole.ROLE_ADMIN,
      status: UserStatus.ACTIVE,
      walletAmount: 0,
    });

    return res.status(200).json({ success: true, responseMessage: 'Admin registered Successfully' });
  } catch (err) {
    next(err);
  }
});

// POST /api/user/register
router.post('/register', async (req, res, next) => {
  try {
    const data = req.body || {};
    if (!data.emailId || !data.password || !data.role) {
      return res.status(400).json({ success: false, responseMessage: 'bad request, missing required fields or role' });
    }

    const existingUser = await User.findOne({ emailId: data.emailId.toLowerCase(), status: UserStatus.ACTIVE });
    if (existingUser) {
      return res.status(400).json({ success: false, responseMessage: 'User with this Email Id already resgistered!!!' });
    }

    let sellerDoc = null;
    if (data.role === UserRole.ROLE_DELIVERY) {
      if (!data.sellerId || !mongoose.isValidObjectId(data.sellerId)) {
        return res.status(400).json({ success: false, responseMessage: 'Seller not found' });
      }
      sellerDoc = await User.findById(data.sellerId);
      if (!sellerDoc) {
        return res.status(404).json({ success: false, responseMessage: 'Seller not found' });
      }
    }

    const address = await Address.create({
      city: data.city || 'N/A',
      pincode: Number(data.pincode) || 0,
      street: data.street || 'N/A',
    });

    const hashedPassword = await bcrypt.hash(data.password, 10);
    await User.create({
      firstName: data.firstName || '',
      lastName: data.lastName || '',
      emailId: data.emailId.toLowerCase(),
      password: hashedPassword,
      phoneNo: data.phoneNo || 'N/A',
      role: data.role,
      address: address._id,
      seller: sellerDoc ? sellerDoc._id : null,
      walletAmount: 0,
      status: UserStatus.ACTIVE,
    });

    return res.status(200).json({ success: true, responseMessage: 'User registered Successfully' });
  } catch (err) {
    next(err);
  }
});

// POST /api/user/login
router.post('/login', async (req, res, next) => {
  try {
    const { emailId, password, role } = req.body || {};
    if (!emailId || !password || !role) {
      return res.status(400).json({ success: false, responseMessage: 'Missing Input' });
    }

    const user = await User.findOne({
      emailId: emailId.toLowerCase(),
      role,
      status: UserStatus.ACTIVE,
    }).populate('address');

    if (!user) {
      return res.status(400).json({ success: false, responseMessage: 'Invalid email or password.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, responseMessage: 'Invalid email or password.' });
    }

    const jwtToken = generateToken(user.emailId);
    return res.status(200).json({
      user: toUserDto(user),
      jwtToken,
      success: true,
      responseMessage: 'Logged in sucessful',
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/user/google-login
router.post('/google-login', async (req, res, next) => {
  try {
    const { tokenId, role } = req.body || {};
    if (!tokenId || !role) {
      return res.status(400).json({ success: false, responseMessage: 'Missing Google token or role' });
    }

    const clientId = process.env.GOOGLE_CLIENT_ID || '111776091583-n8rcj7t8pur8uruf23d8uq5e8v3j8imo.apps.googleusercontent.com';
    const client = new OAuth2Client(clientId);
    const ticket = await client.verifyIdToken({ idToken: tokenId, audience: clientId });
    const payload = ticket.getPayload();

    if (!payload || !payload.email) {
      return res.status(400).json({ success: false, responseMessage: 'Invalid Google ID Token' });
    }

    const email = payload.email.toLowerCase();
    let user = await User.findOne({ emailId: email, role, status: UserStatus.ACTIVE }).populate('address');

    if (!user) {
      const address = await Address.create({ city: 'N/A', street: 'N/A', pincode: 0 });
      const hashedPassword = await bcrypt.hash(`GOOGLE_OAUTH_LOGIN_${email}`, 10);
      user = await User.create({
        emailId: email,
        firstName: payload.given_name || '',
        lastName: payload.family_name || '',
        role,
        status: UserStatus.ACTIVE,
        walletAmount: 0,
        password: hashedPassword,
        address: address._id,
      });
      user = await User.findById(user._id).populate('address');
    }

    const jwtToken = generateToken(user.emailId);
    return res.status(200).json({
      user: toUserDto(user),
      jwtToken,
      success: true,
      responseMessage: 'Logged in successfully via Google',
    });
  } catch (err) {
    return res.status(500).json({ success: false, responseMessage: `Google login failed: ${err.message}` });
  }
});

// GET /api/user/fetch/role-wise?role=...
router.get('/fetch/role-wise', protect, authorize(UserRole.ROLE_ADMIN), async (req, res, next) => {
  try {
    const { role } = req.query;
    if (!role) {
      return res.status(400).json({ success: false, responseMessage: 'missing role' });
    }

    const users = await User.find({ role, status: UserStatus.ACTIVE })
      .populate('address')
      .populate({ path: 'seller', populate: { path: 'address' } });

    const userDtos = users.map((u) => toUserDto(u, role === UserRole.ROLE_DELIVERY));
    return res.status(200).json({
      users: userDtos,
      success: users.length > 0,
      responseMessage: users.length > 0 ? 'User Fetched Successfully' : 'No Users Found',
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/user/fetch/seller/delivery-person?sellerId=...
router.get('/fetch/seller/delivery-person', async (req, res, next) => {
  try {
    const { sellerId } = req.query;
    if (!sellerId || !mongoose.isValidObjectId(sellerId)) {
      return res.status(400).json({ success: false, responseMessage: 'missing seller id' });
    }

    const seller = await User.findById(sellerId);
    if (!seller) {
      return res.status(400).json({ success: false, responseMessage: 'Seller not found' });
    }

    const users = await User.find({
      seller: seller._id,
      role: UserRole.ROLE_DELIVERY,
      status: UserStatus.ACTIVE,
    }).populate('address');

    return res.status(200).json({
      users: users.map((u) => toUserDto(u)),
      success: users.length > 0,
      responseMessage: users.length > 0 ? 'User Fetched Successfully' : 'No Delivery Guys Found',
    });
  } catch (err) {
    next(err);
  }
});

// PUT /api/user/update/status
router.put('/update/status', protect, authorize(UserRole.ROLE_ADMIN), async (req, res, next) => {
  try {
    const { userId, status } = req.body || {};
    if (!userId || !mongoose.isValidObjectId(userId) || !status) {
      return res.status(400).json({ success: false, responseMessage: 'bad request, user id or status is missing' });
    }

    const user = await User.findByIdAndUpdate(userId, { status }, { new: true });
    if (!user) {
      return res.status(404).json({ success: false, responseMessage: 'User not found' });
    }

    return res.status(200).json({ success: true, responseMessage: `User ${status} Successfully!!!` });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/user/delete/seller?sellerId=...
router.delete('/delete/seller', protect, authorize(UserRole.ROLE_ADMIN), async (req, res, next) => {
  try {
    const { sellerId } = req.query;
    if (!sellerId || !mongoose.isValidObjectId(sellerId)) {
      return res.status(400).json({ success: false, responseMessage: 'missing seller id' });
    }

    const seller = await User.findById(sellerId);
    if (!seller) {
      return res.status(400).json({ success: false, responseMessage: 'Seller not found' });
    }

    seller.status = UserStatus.DEACTIVATED;
    await seller.save();

    await User.updateMany(
      { seller: seller._id, role: UserRole.ROLE_DELIVERY, status: UserStatus.ACTIVE },
      { status: UserStatus.DEACTIVATED }
    );

    await Product.updateMany(
      { seller: seller._id, status: ProductStatus.AVAILABLE },
      { status: ProductStatus.DEACTIVATED }
    );

    return res.status(200).json({ success: true, responseMessage: 'Seller Deactivated Successful' });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/user/delete/seller/delivery-person?deliveryId=...
router.delete('/delete/seller/delivery-person', async (req, res, next) => {
  try {
    const { deliveryId } = req.query;
    if (!deliveryId || !mongoose.isValidObjectId(deliveryId)) {
      return res.status(400).json({ success: false, responseMessage: 'missing delivery person id' });
    }

    const delivery = await User.findByIdAndUpdate(deliveryId, { status: UserStatus.DEACTIVATED }, { new: true });
    if (!delivery) {
      return res.status(400).json({ success: false, responseMessage: 'Delivery Person not found' });
    }

    return res.status(200).json({ success: true, responseMessage: 'Delivery Person Deactivated Successful' });
  } catch (err) {
    next(err);
  }
});

// GET /api/user/fetch/user-id?userId=...
router.get('/fetch/user-id', async (req, res, next) => {
  try {
    const { userId } = req.query;
    if (!userId || !mongoose.isValidObjectId(userId)) {
      return res.status(400).json({ success: false, responseMessage: 'Invalid Input' });
    }

    const user = await User.findById(userId)
      .populate('address')
      .populate({ path: 'seller', populate: { path: 'address' } });

    if (!user) {
      return res.status(200).json({ users: [], success: false, responseMessage: 'No Users Found' });
    }

    return res.status(200).json({
      users: [toUserDto(user, user.role === UserRole.ROLE_DELIVERY)],
      success: true,
      responseMessage: 'User Fetched Successfully',
    });
  } catch (err) {
    next(err);
  }
});

// PUT /api/user/update/wallet
router.put('/update/wallet', async (req, res, next) => {
  try {
    const { id, walletAmount } = req.body || {};
    const amount = Number(walletAmount);
    if (!id || !mongoose.isValidObjectId(id) || !Number.isFinite(amount) || amount <= 0) {
      return res.status(400).json({ success: false, responseMessage: 'Invalid Input' });
    }

    const customer = await User.findById(id);
    if (!customer || customer.role !== UserRole.ROLE_CUSTOMER) {
      return res.status(400).json({ success: false, responseMessage: 'Customer Not Found' });
    }

    customer.walletAmount = (customer.walletAmount || 0) + amount;
    await customer.save();

    return res.status(200).json({ success: true, responseMessage: 'Customer Wallet Updated Successful!!!' });
  } catch (err) {
    next(err);
  }
});

// PUT /api/user/update/profile
router.put('/update/profile', async (req, res, next) => {
  try {
    const { userId, firstName, lastName, phoneNo, street, city, pincode } = req.body || {};
    if (!userId || !mongoose.isValidObjectId(userId)) {
      return res.status(400).json({ success: false, responseMessage: 'Invalid Update Request: User ID missing' });
    }

    const user = await User.findById(userId).populate('address');
    if (!user) {
      return res.status(400).json({ success: false, responseMessage: `User Not Found with ID: ${userId}` });
    }

    if (firstName !== undefined) user.firstName = firstName;
    if (lastName !== undefined) user.lastName = lastName;
    if (phoneNo !== undefined) user.phoneNo = phoneNo;

    let addressDoc = user.address ? await Address.findById(user.address._id || user.address) : null;
    if (!addressDoc) {
      addressDoc = new Address();
    }
    if (street !== undefined) addressDoc.street = street;
    if (city !== undefined) addressDoc.city = city;
    if (pincode !== undefined && Number(pincode) > 0) addressDoc.pincode = Number(pincode);
    await addressDoc.save();

    user.address = addressDoc._id;
    await user.save();

    return res.status(200).json({ success: true, responseMessage: 'Profile Updated Successfully!' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
