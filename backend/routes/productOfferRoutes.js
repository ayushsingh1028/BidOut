const express = require('express');
const mongoose = require('mongoose');
const ProductOffer = require('../models/ProductOffer');
const Product = require('../models/Product');
const User = require('../models/User');
const { ProductOfferStatus } = require('../config/constants');

const router = express.Router();

const populateOffer = (query) =>
  query
    .populate({
      path: 'product',
      populate: [
        { path: 'category' },
        { path: 'seller', populate: { path: 'address' } },
      ],
    })
    .populate({ path: 'user', populate: { path: 'address' } });

// POST /api/product/offer/add
router.post('/add', async (req, res, next) => {
  try {
    const { userId, productId, amount } = req.body || {};
    const offerAmount = Number(amount);

    if (!userId || !productId || !mongoose.isValidObjectId(userId) || !mongoose.isValidObjectId(productId) || !Number.isFinite(offerAmount) || offerAmount <= 0) {
      return res.status(400).json({ success: false, responseMessage: 'Bad Request, Invalid Request Data' });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(400).json({ success: false, responseMessage: 'Product not found' });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(400).json({ success: false, responseMessage: 'User not found' });
    }

    if (product.price > offerAmount) {
      return res.status(400).json({ success: false, responseMessage: "Offer Amount can't be less than Product Min Amount!!!" });
    }

    if ((user.walletAmount || 0) < offerAmount) {
      return res.status(400).json({ success: false, responseMessage: 'Insufficient Fund in Wallet to add the Offer!!!' });
    }

    await ProductOffer.create({
      product: product._id,
      user: user._id,
      amount: offerAmount,
      dateTime: String(Date.now()),
      status: ProductOfferStatus.ACTIVE,
    });

    return res.status(200).json({ success: true, responseMessage: 'Product Offer added succcessfully!!!' });
  } catch (err) {
    next(err);
  }
});

// GET /api/product/offer/fetch/product?productId=...
router.get('/fetch/product', async (req, res, next) => {
  try {
    const { productId } = req.query;
    if (!productId || !mongoose.isValidObjectId(productId)) {
      return res.status(400).json({ success: false, responseMessage: 'Bad Request, Product id missing' });
    }

    const offers = await populateOffer(
      ProductOffer.find({
        product: productId,
        status: { $in: [ProductOfferStatus.ACTIVE, ProductOfferStatus.LOSE, ProductOfferStatus.WIN] },
      })
    );

    return res.status(200).json({
      offers,
      success: offers.length > 0,
      responseMessage: offers.length > 0 ? 'Offers fetched success' : 'No prouct offers found',
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/product/offer/fetch/user?userId=...
router.get('/fetch/user', async (req, res, next) => {
  try {
    const { userId } = req.query;
    if (!userId || !mongoose.isValidObjectId(userId)) {
      return res.status(400).json({ success: false, responseMessage: 'Bad Request, user id missing' });
    }

    const offers = await populateOffer(
      ProductOffer.find({
        user: userId,
        status: {
          $in: [
            ProductOfferStatus.ACTIVE,
            ProductOfferStatus.LOSE,
            ProductOfferStatus.WIN,
            ProductOfferStatus.CANCELLED,
          ],
        },
      })
    );

    return res.status(200).json({
      offers,
      success: offers.length > 0,
      responseMessage: offers.length > 0 ? 'Offers fetched success' : 'No offers found',
    });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/product/offer/id?offerId=...
router.delete('/id', async (req, res, next) => {
  try {
    const { offerId } = req.query;
    if (!offerId || !mongoose.isValidObjectId(offerId)) {
      return res.status(400).json({ success: false, responseMessage: 'offer id missing' });
    }

    const offer = await ProductOffer.findByIdAndUpdate(
      offerId,
      { status: ProductOfferStatus.CANCELLED },
      { new: true }
    );
    if (!offer) {
      return res.status(404).json({ success: false, responseMessage: 'Offer not found' });
    }

    return res.status(200).json({ success: true, responseMessage: 'Product Offer cancelled successfully!' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
