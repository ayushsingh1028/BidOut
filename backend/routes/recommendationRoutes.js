const express = require('express');
const Product = require('../models/Product');
const ProductOffer = require('../models/ProductOffer');
const { ProductStatus, ProductOfferStatus } = require('../config/constants');

const router = express.Router();

// POST /api/recommendations
router.post('/', async (req, res, next) => {
  try {
    const {
      recentlyViewedItems = [],
      viewedCategories = [],
      searchKeywords = [],
    } = req.body || {};

    const recentlyViewedSet = new Set((recentlyViewedItems || []).map(String));
    const availableProducts = await Product.find({ status: ProductStatus.AVAILABLE }).populate('category');

    const nowMs = Date.now();
    const liveProducts = availableProducts.filter((p) => {
      if (!p.endDate) return false;
      const num = Number(p.endDate);
      if (Number.isFinite(num)) return num > nowMs;
      return new Date(p.endDate).getTime() > nowMs;
    });

    const scored = [];
    for (const product of liveProducts) {
      if (recentlyViewedSet.has(product._id.toString())) continue;

      let score = 0;
      let reason = 'Trending Item';

      const catName = product.category?.name;
      if (catName && viewedCategories.includes(catName)) {
        score += 10;
        reason = `Because you viewed ${catName}`;
      }

      const pName = (product.name || '').toLowerCase();
      const pDesc = (product.description || '').toLowerCase();
      if (
        searchKeywords.some(
          (k) => pName.includes(String(k).toLowerCase()) || pDesc.includes(String(k).toLowerCase())
        )
      ) {
        score += 15;
        if (score > 10) reason = 'Matches your search interests';
      }

      const bidCount = await ProductOffer.countDocuments({
        product: product._id,
        status: ProductOfferStatus.ACTIVE,
      });
      score += bidCount * 2;

      if (score === bidCount * 2 && bidCount > 0) {
        reason = `Popular item with ${bidCount} bids`;
      }

      scored.push({ product, score, reason, bidCount });
    }

    scored.sort((a, b) => b.score - a.score || b.bidCount - a.bidCount);

    const recommendedItems = scored.slice(0, 8).map((sp) => ({
      productId: sp.product._id.toString(),
      category: sp.product.category?.name || 'General',
      reason: sp.reason,
      name: sp.product.name,
      description: sp.product.description,
      image1: sp.product.image1,
      price: sp.product.price != null ? String(sp.product.price) : '0.00',
    }));

    return res.status(200).json({
      recommendedItems,
      homepageSections: ['Recommended for You', 'Trending Auctions', 'Ending Soon'],
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
