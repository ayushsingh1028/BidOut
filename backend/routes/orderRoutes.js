const express = require('express');
const mongoose = require('mongoose');
const Order = require('../models/Order');
const Product = require('../models/Product');
const User = require('../models/User');
const { DeliveryStatus, DeliveryTime, UserRole } = require('../config/constants');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

const ALL_DELIVERY_STATUSES = [
  DeliveryStatus.PENDING,
  DeliveryStatus.DELIVERED,
  DeliveryStatus.ON_THE_WAY,
  DeliveryStatus.PROCESSING,
];

const populateOrder = (query) =>
  query
    .populate({ path: 'user', populate: { path: 'address' } })
    .populate({
      path: 'product',
      populate: [
        { path: 'category' },
        { path: 'seller', populate: { path: 'address' } },
      ],
    })
    .populate({ path: 'deliveryPerson', populate: { path: 'address' } })
    .populate('productOffer');

// GET /api/order/fetch/all
router.get('/fetch/all', protect, authorize(UserRole.ROLE_ADMIN), async (_req, res, next) => {
  try {
    const orders = await populateOrder(Order.find());
    return res.status(200).json({
      orders,
      success: orders.length > 0,
      responseMessage: orders.length > 0 ? 'Orders fetched successful' : 'No orders found',
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/order/fetch/user-wise?userId=...
router.get('/fetch/user-wise', async (req, res, next) => {
  try {
    const { userId } = req.query;
    if (!userId || !mongoose.isValidObjectId(userId)) {
      return res.status(400).json({ success: false, responseMessage: 'User Id missing' });
    }

    const orders = await populateOrder(Order.find({ user: userId, status: { $in: ALL_DELIVERY_STATUSES } }));
    return res.status(200).json({
      orders,
      success: orders.length > 0,
      responseMessage: orders.length > 0 ? 'Orders fetched successful' : 'No orders found',
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/order/fetch/seller-wise?sellerId=...
router.get('/fetch/seller-wise', async (req, res, next) => {
  try {
    const { sellerId } = req.query;
    if (!sellerId || !mongoose.isValidObjectId(sellerId)) {
      return res.status(400).json({ success: false, responseMessage: 'Seller Id missing' });
    }

    const sellerProducts = await Product.find({ seller: sellerId }).select('_id');
    const productIds = sellerProducts.map((p) => p._id);

    const orders = await populateOrder(
      Order.find({ product: { $in: productIds }, status: { $in: ALL_DELIVERY_STATUSES } })
    );
    return res.status(200).json({
      orders,
      success: orders.length > 0,
      responseMessage: orders.length > 0 ? 'Orders fetched successful' : 'No orders found',
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/order/fetch?orderId=...
router.get('/fetch', async (req, res, next) => {
  try {
    const { orderId } = req.query;
    if (!orderId) {
      return res.status(400).json({ success: false, responseMessage: 'Order Id missing' });
    }

    const orders = await populateOrder(Order.find({ orderId }));
    return res.status(200).json({
      orders,
      success: orders.length > 0,
      responseMessage: orders.length > 0 ? 'Orders fetched successful' : 'No orders found',
    });
  } catch (err) {
    next(err);
  }
});

// PUT /api/order/assign/delivery-person
router.put('/assign/delivery-person', async (req, res, next) => {
  try {
    const { orderId, deliveryId } = req.body || {};
    if (!orderId || !deliveryId || !mongoose.isValidObjectId(deliveryId)) {
      return res.status(400).json({ success: false, responseMessage: 'missing input' });
    }

    const deliveryPerson = await User.findById(deliveryId);
    if (!deliveryPerson) {
      return res.status(400).json({ success: false, responseMessage: 'Delivery Person not found' });
    }

    await Order.updateMany(
      { orderId, status: { $in: ALL_DELIVERY_STATUSES } },
      { deliveryPerson: deliveryPerson._id, deliveryStatus: DeliveryStatus.PENDING }
    );

    const updatedOrders = await populateOrder(Order.find({ orderId }));
    return res.status(200).json({
      orders: updatedOrders,
      success: true,
      responseMessage: 'Orders fetched successful',
    });
  } catch (err) {
    next(err);
  }
});

// PUT /api/order/update/delivery-status
router.put('/update/delivery-status', protect, authorize(UserRole.ROLE_DELIVERY), async (req, res, next) => {
  try {
    const { orderId, deliveryStatus, deliveryTime, deliveryDate, deliveryId } = req.body || {};
    if (!orderId || !deliveryStatus || !deliveryTime || !deliveryId || !mongoose.isValidObjectId(deliveryId)) {
      return res.status(400).json({ success: false, responseMessage: 'missing input' });
    }

    const updateFields = {
      status: deliveryStatus,
      deliveryDate,
      deliveryTime,
    };
    if (deliveryStatus === DeliveryStatus.DELIVERED) {
      updateFields.deliveryStatus = DeliveryStatus.DELIVERED;
    }

    await Order.updateMany({ orderId, status: { $in: ALL_DELIVERY_STATUSES } }, updateFields);
    const updatedOrders = await populateOrder(Order.find({ orderId }));

    return res.status(200).json({
      orders: updatedOrders,
      success: true,
      responseMessage: 'Orders fetched successful',
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/order/fetch/delivery-wise?deliveryPersonId=...
router.get('/fetch/delivery-wise', protect, authorize(UserRole.ROLE_DELIVERY), async (req, res, next) => {
  try {
    const { deliveryPersonId } = req.query;
    if (!deliveryPersonId || !mongoose.isValidObjectId(deliveryPersonId)) {
      return res.status(400).json({ success: false, responseMessage: 'Delivery Person Id missing' });
    }

    const orders = await populateOrder(
      Order.find({ deliveryPerson: deliveryPersonId, status: { $in: ALL_DELIVERY_STATUSES } })
    );

    return res.status(200).json({
      orders,
      success: orders.length > 0,
      responseMessage: orders.length > 0 ? 'Orders fetched successful' : 'No orders found',
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/order/fetch/delivery-status/all
router.get('/fetch/delivery-status/all', (_req, res) => {
  res.status(200).json(Object.values(DeliveryStatus));
});

// GET /api/order/fetch/delivery-time/all
router.get('/fetch/delivery-time/all', (_req, res) => {
  res.status(200).json(Object.values(DeliveryTime));
});

module.exports = router;
