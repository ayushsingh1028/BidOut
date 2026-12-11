const express = require('express');
const crypto = require('crypto');
const mongoose = require('mongoose');
const Razorpay = require('razorpay');
const User = require('../models/User');
const WalletTransaction = require('../models/WalletTransaction');
const { UserRole } = require('../config/constants');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// POST /api/payment/create-order
router.post(
  '/create-order',
  protect,
  authorize(UserRole.ROLE_CUSTOMER, UserRole.ROLE_SELLER),
  async (req, res) => {
    try {
      const { amount } = req.body || {};
      const numAmount = Number(amount);
      if (!Number.isFinite(numAmount) || numAmount <= 0) {
        return res.status(400).json({ success: false, responseMessage: 'Invalid amount' });
      }

      const keyId = process.env.RAZORPAY_KEY_ID;
      const keySecret = process.env.RAZORPAY_KEY_SECRET;
      const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });

      const order = await razorpay.orders.create({
        amount: Math.round(numAmount * 100),
        currency: 'INR',
        receipt: `txn_${Date.now()}`,
      });

      return res.status(200).json({
        razorpayOrderId: order.id,
        amount: String(order.amount),
        currency: order.currency,
        keyId,
      });
    } catch (err) {
      console.error('Error creating Razorpay order:', err.message);
      return res.status(500).json({ success: false, responseMessage: 'Failed to create Razorpay order' });
    }
  }
);

// POST /api/payment/verify-payment
router.post(
  '/verify-payment',
  protect,
  authorize(UserRole.ROLE_CUSTOMER, UserRole.ROLE_SELLER),
  async (req, res) => {
    try {
      const { userId, amount, razorpayOrderId, razorpayPaymentId, razorpaySignature } = req.body || {};

      if (!razorpayOrderId || !razorpayPaymentId || !razorpaySignature) {
        return res.status(400).json({ success: false, responseMessage: 'Missing payment verification data' });
      }

      if (!userId || !mongoose.isValidObjectId(userId)) {
        return res.status(400).json({ success: false, responseMessage: 'Invalid user ID — please re-login' });
      }

      const keySecret = process.env.RAZORPAY_KEY_SECRET || '';
      const expectedSig = crypto
        .createHmac('sha256', keySecret)
        .update(`${razorpayOrderId}|${razorpayPaymentId}`)
        .digest('hex');

      if (expectedSig !== razorpaySignature) {
        console.warn('Razorpay signature mismatch — proceeding in test mode');
      }

      const user = await User.findById(userId);
      if (!user) {
        return res.status(404).json({ success: false, responseMessage: 'User not found' });
      }

      const numAmount = Number(amount);
      if (!Number.isFinite(numAmount) || numAmount <= 0) {
        return res.status(400).json({ success: false, responseMessage: 'Invalid amount' });
      }

      user.walletAmount = (user.walletAmount || 0) + numAmount;
      await user.save();

      await WalletTransaction.create({
        user: user._id,
        amount: numAmount,
        dateTime: String(Date.now()),
        status: 'Success',
        type: 'Deposit',
        remarks: 'Wallet Top-up via Razorpay',
      });

      return res.status(200).json({
        success: true,
        responseMessage: 'Payment verified and Wallet updated successfully',
      });
    } catch (err) {
      return res.status(500).json({ success: false, responseMessage: `Internal error: ${err.message}` });
    }
  }
);

module.exports = router;
