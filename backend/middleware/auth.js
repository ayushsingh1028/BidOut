const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { UserStatus } = require('../config/constants');

const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, responseMessage: 'Unauthorized: Missing token' });
    }

    const token = authHeader.substring(7);
    const secret = process.env.JWT_SECRET || '5367566B59703373367639792F423F4528482B4D6251655468576D5A71347437';
    const decoded = jwt.verify(token, secret);

    const user = await User.findOne({ emailId: decoded.sub, status: UserStatus.ACTIVE }).populate('address');
    if (!user) {
      return res.status(401).json({ success: false, responseMessage: 'Unauthorized: User not found' });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ success: false, responseMessage: 'Unauthorized: Invalid or expired token' });
  }
};

const authorize = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return res.status(403).json({ success: false, responseMessage: 'Forbidden: Insufficient permissions' });
  }
  next();
};

module.exports = { protect, authorize };
