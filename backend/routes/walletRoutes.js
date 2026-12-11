const express = require('express');
const mongoose = require('mongoose');
const WalletTransaction = require('../models/WalletTransaction');
const User = require('../models/User');

const router = express.Router();

// GET /api/wallet/transaction/fetch?userId=...
router.get('/fetch', async (req, res, next) => {
  try {
    const { userId } = req.query;
    if (!userId || !mongoose.isValidObjectId(userId)) {
      return res.status(400).json({ success: false, responseMessage: 'missing user id' });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(400).json({ success: false, responseMessage: 'user not found' });
    }

    const transactions = await WalletTransaction.find({ user: userId }).sort({ createdAt: -1 });
    return res.status(200).json({
      transactions,
      success: transactions.length > 0,
      responseMessage: transactions.length > 0 ? 'transactions fetched success' : 'no transactions found',
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/wallet/transaction/fetch/all
router.get('/fetch/all', async (_req, res, next) => {
  try {
    const transactions = await WalletTransaction.find()
      .populate({ path: 'user', populate: { path: 'address' } })
      .sort({ createdAt: -1 });

    return res.status(200).json({
      transactions,
      success: transactions.length > 0,
      responseMessage: transactions.length > 0 ? 'transactions fetched success' : 'no transactions found',
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
