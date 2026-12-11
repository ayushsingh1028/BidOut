const express = require('express');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const mongoose = require('mongoose');
const Product = require('../models/Product');
const ProductImage = require('../models/ProductImage');
const Category = require('../models/Category');
const User = require('../models/User');
const { ProductStatus } = require('../config/constants');
const { upload, uploadDir } = require('../middleware/upload');
const { settleIfNeeded } = require('../services/auctionScheduler');

const router = express.Router();

const FALLBACK_IMAGE_DIR = 'C:/Users/ayush/OneDrive/Pictures/project image';

const populateProduct = (query) =>
  query
    .populate('category')
    .populate({ path: 'seller', populate: { path: 'address' } })
    .populate({ path: 'buyer', populate: { path: 'address' } });

const ALL_VISIBLE_STATUSES = [
  ProductStatus.AVAILABLE,
  ProductStatus.SOLD,
  ProductStatus.UNSOLD,
  ProductStatus.DEACTIVATED,
  ProductStatus.CLEARANCE,
  ProductStatus.PENDING_CLEARANCE,
];

const imageFields = upload.fields([
  { name: 'image1', maxCount: 1 },
  { name: 'image2', maxCount: 1 },
  { name: 'image3', maxCount: 1 },
]);

const saveImageToDb = async (file) => {
  if (!file || !file.buffer) return '';
  const ext = path.extname(file.originalname || '').toLowerCase() || '.jpg';
  const filename = `${crypto.randomUUID().replace(/-/g, '')}${ext}`;
  await ProductImage.create({
    filename,
    contentType: file.mimetype || 'image/jpeg',
    data: file.buffer,
  });
  return filename;
};

// POST /api/product/add
router.post('/add', imageFields, async (req, res, next) => {
  try {
    const { name, description, price, quantity, categoryId, sellerId, endDate, startDate, status } = req.body || {};
    if (!categoryId || !sellerId || !mongoose.isValidObjectId(categoryId) || !mongoose.isValidObjectId(sellerId)) {
      return res.status(400).json({ success: false, responseMessage: 'missing input' });
    }

    const seller = await User.findById(sellerId);
    if (!seller) {
      return res.status(404).json({ success: false, responseMessage: 'Seller not found' });
    }

    const category = await Category.findById(categoryId);
    if (!category) {
      return res.status(404).json({ success: false, responseMessage: 'Category not found' });
    }

    const files = req.files || {};
    const [image1, image2, image3] = await Promise.all([
      saveImageToDb(files.image1?.[0]),
      saveImageToDb(files.image2?.[0]),
      saveImageToDb(files.image3?.[0]),
    ]);

    await Product.create({
      name,
      description: description || '',
      price: Number(price) || 0,
      quantity: Number(quantity) || 1,
      category: category._id,
      seller: seller._id,
      status: status || ProductStatus.AVAILABLE,
      endDate: endDate || '',
      startDate: startDate || '',
      image1,
      image2,
      image3,
    });

    return res.status(200).json({ success: true, responseMessage: 'Product added successful' });
  } catch (err) {
    next(err);
  }
});

// PUT /api/product/update/detail
router.put('/update/detail', async (req, res, next) => {
  try {
    const { id, name, description, quantity, categoryId, endDate } = req.body || {};
    if (!id || !mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, responseMessage: 'missing input' });
    }

    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({ success: false, responseMessage: 'product not found' });
    }

    if (endDate && Number(endDate) < Date.now()) {
      return res.status(400).json({ success: false, responseMessage: 'Expiry Date must be in the future' });
    }

    if (categoryId && mongoose.isValidObjectId(categoryId)) {
      product.category = categoryId;
    }
    if (name !== undefined) product.name = name;
    if (description !== undefined) product.description = description;
    if (quantity !== undefined) product.quantity = Number(quantity);
    if (endDate !== undefined) product.endDate = String(endDate);
    product.status = ProductStatus.AVAILABLE;

    await product.save();
    return res.status(200).json({ success: true, responseMessage: 'Product updated successful!!!' });
  } catch (err) {
    next(err);
  }
});

// PUT /api/product/update/image
router.put('/update/image', imageFields, async (req, res, next) => {
  try {
    const { id } = req.body || {};
    if (!id || !mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, responseMessage: 'missing input' });
    }

    const files = req.files || {};
    if (!files.image1?.[0] || !files.image2?.[0] || !files.image3?.[0]) {
      return res.status(400).json({ success: false, responseMessage: 'Image not selected' });
    }

    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({ success: false, responseMessage: 'Product not found' });
    }

    const oldImages = [product.image1, product.image2, product.image3].filter(Boolean);
    const [image1, image2, image3] = await Promise.all([
      saveImageToDb(files.image1[0]),
      saveImageToDb(files.image2[0]),
      saveImageToDb(files.image3[0]),
    ]);
    product.image1 = image1;
    product.image2 = image2;
    product.image3 = image3;
    await product.save();

    if (oldImages.length > 0) {
      await ProductImage.deleteMany({ filename: { $in: oldImages } });
      for (const img of oldImages) {
        const p = path.join(uploadDir, path.basename(img));
        if (fs.existsSync(p)) fs.unlink(p, () => {});
      }
    }

    return res.status(200).json({ success: true, responseMessage: 'Product Image Updated Successful' });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/product/delete?productId=...&sellerId=...
router.delete('/delete', async (req, res, next) => {
  try {
    const { productId, sellerId } = req.query;
    if (!productId || !sellerId || !mongoose.isValidObjectId(productId) || !mongoose.isValidObjectId(sellerId)) {
      return res.status(400).json({ success: false, responseMessage: 'missing input' });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, responseMessage: 'product not found, failed to delete the product' });
    }

    if (product.seller.toString() !== sellerId) {
      return res.status(403).json({ success: false, responseMessage: "Product not owned by Seller, Can't Delete" });
    }

    if (product.status !== ProductStatus.AVAILABLE) {
      return res.status(400).json({ success: false, responseMessage: "Product Not Avaibale for Sell, Can't Delete product" });
    }

    product.status = ProductStatus.DEACTIVATED;
    await product.save();

    return res.status(200).json({ success: true, responseMessage: 'Product Deleted Successful' });
  } catch (err) {
    next(err);
  }
});

// GET /api/product/fetch?productId=...
router.get('/fetch', async (req, res, next) => {
  try {
    const { productId } = req.query;
    if (!productId || !mongoose.isValidObjectId(productId)) {
      return res.status(400).json({ success: false, responseMessage: 'missing product id' });
    }

    const product = await populateProduct(Product.findById(productId));
    if (!product) {
      return res.status(404).json({ success: false, responseMessage: 'Product not found' });
    }

    return res.status(200).json({ products: [product], success: true, responseMessage: 'Product fetched success' });
  } catch (err) {
    next(err);
  }
});

// GET /api/product/fetch/all?status=...
router.get('/fetch/all', async (req, res, next) => {
  try {
    await settleIfNeeded();
    const { status } = req.query;
    const statuses = status ? [status] : ALL_VISIBLE_STATUSES;
    const products = await populateProduct(Product.find({ status: { $in: statuses } }));

    return res.status(200).json({
      products,
      success: products.length > 0,
      responseMessage: products.length > 0 ? 'Product fetched success' : 'No products found',
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/product/fetch/seller-wise?sellerId=...&status=...
router.get('/fetch/seller-wise', async (req, res, next) => {
  try {
    await settleIfNeeded();
    const { sellerId, status } = req.query;
    if (!sellerId || !mongoose.isValidObjectId(sellerId)) {
      return res.status(400).json({ success: false, responseMessage: 'Seller not found' });
    }

    const statuses = status ? [status] : ALL_VISIBLE_STATUSES;
    const products = await populateProduct(Product.find({ seller: sellerId, status: { $in: statuses } }));

    return res.status(200).json({
      products,
      success: products.length > 0,
      responseMessage: products.length > 0 ? 'Product fetched success' : 'No products found',
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/product/fetch/seller-wise/category-wise?sellerId=...&categoryId=...&status=...
router.get('/fetch/seller-wise/category-wise', async (req, res, next) => {
  try {
    await settleIfNeeded();
    const { sellerId, categoryId, status } = req.query;
    if (!sellerId || !categoryId || !mongoose.isValidObjectId(sellerId) || !mongoose.isValidObjectId(categoryId)) {
      return res.status(400).json({ success: false, responseMessage: 'missing input' });
    }

    const statuses = status ? [status] : ALL_VISIBLE_STATUSES;
    const products = await populateProduct(
      Product.find({ seller: sellerId, category: categoryId, status: { $in: statuses } })
    );

    return res.status(200).json({
      products,
      success: products.length > 0,
      responseMessage: products.length > 0 ? 'Product fetched success' : 'No products found',
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/product/search?productName=...
router.get('/search', async (req, res, next) => {
  try {
    const { productName } = req.query;
    if (productName === undefined) {
      return res.status(400).json({ success: false, responseMessage: 'missing input, product name' });
    }

    const products = await populateProduct(
      Product.find({
        name: { $regex: productName, $options: 'i' },
        status: { $in: [ProductStatus.AVAILABLE] },
      })
    );

    return res.status(200).json({
      products,
      success: products.length > 0,
      responseMessage: products.length > 0 ? 'Product fetched success' : 'No products found',
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/product/search/seller-wise?productName=...&sellerId=...
router.get('/search/seller-wise', async (req, res, next) => {
  try {
    const { productName, sellerId } = req.query;
    if (productName === undefined || !sellerId || !mongoose.isValidObjectId(sellerId)) {
      return res.status(400).json({ success: false, responseMessage: 'missing input' });
    }

    const products = await populateProduct(
      Product.find({
        seller: sellerId,
        name: { $regex: productName, $options: 'i' },
        status: { $in: [ProductStatus.AVAILABLE] },
      })
    );

    return res.status(200).json({
      products,
      success: products.length > 0,
      responseMessage: products.length > 0 ? 'Product fetched success' : 'No products found',
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/product/fetch/category-wise?categoryId=...
router.get('/fetch/category-wise', async (req, res, next) => {
  try {
    const { categoryId } = req.query;
    if (!categoryId || !mongoose.isValidObjectId(categoryId)) {
      return res.status(400).json({ success: false, responseMessage: 'category id missing' });
    }

    const products = await populateProduct(
      Product.find({ category: categoryId, status: { $in: [ProductStatus.AVAILABLE] } })
    );

    return res.status(200).json({
      products,
      success: products.length > 0,
      responseMessage: products.length > 0 ? 'Product fetched success' : 'No products found',
    });
  } catch (err) {
    next(err);
  }
});

// PUT /api/product/approve/clearance?productId=...&sellerId=...
router.put('/approve/clearance', async (req, res, next) => {
  try {
    const { productId, sellerId } = req.query;
    if (!productId || !sellerId || !mongoose.isValidObjectId(productId) || !mongoose.isValidObjectId(sellerId)) {
      return res.status(400).json({ success: false, responseMessage: 'missing input' });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, responseMessage: 'Product not found' });
    }

    if (product.seller.toString() !== sellerId) {
      return res.status(403).json({ success: false, responseMessage: 'unauthorized access' });
    }

    if (product.status !== ProductStatus.PENDING_CLEARANCE && product.status !== ProductStatus.UNSOLD) {
      return res.status(400).json({ success: false, responseMessage: 'product not eligible for clearance' });
    }

    product.price = Number((product.price / 2).toFixed(2));
    product.status = ProductStatus.CLEARANCE;
    product.endDate = String(Date.now() + 86400000 * 2);
    await product.save();

    return res.status(200).json({ success: true, responseMessage: 'Product moved to clearance at half price!' });
  } catch (err) {
    next(err);
  }
});

// GET /api/product/seller/dashboard/analytics?sellerId=...
router.get('/seller/dashboard/analytics', async (req, res, next) => {
  try {
    await settleIfNeeded();
    const { sellerId } = req.query;
    if (!sellerId || !mongoose.isValidObjectId(sellerId)) {
      return res.status(400).json({ success: false, responseMessage: 'missing seller id' });
    }

    const seller = await User.findById(sellerId);
    if (!seller) {
      return res.status(400).json({ success: false, responseMessage: 'seller not found' });
    }

    const products = await Product.find({ seller: sellerId });

    let liveAuctions = 0;
    let clearanceAuctions = 0;
    let pendingClearance = 0;
    let soldProducts = 0;
    let unsoldProducts = 0;
    let totalRevenue = 0;

    for (const p of products) {
      const s = (p.status || '').toLowerCase();
      if (s === ProductStatus.AVAILABLE.toLowerCase()) liveAuctions++;
      else if (s === ProductStatus.CLEARANCE.toLowerCase()) clearanceAuctions++;
      else if (s === ProductStatus.PENDING_CLEARANCE.toLowerCase()) pendingClearance++;
      else if (s === ProductStatus.SOLD.toLowerCase()) {
        soldProducts++;
        totalRevenue += Number(p.price || 0);
      } else if (s === ProductStatus.UNSOLD.toLowerCase()) unsoldProducts++;
    }

    return res.status(200).json({
      totalProducts: products.length,
      liveAuctions,
      clearanceAuctions,
      pendingClearance,
      soldProducts,
      unsoldProducts,
      totalRevenue,
      success: true,
      responseMessage: 'Analytics fetched successfully',
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/product/:productImageName (must be last!)
router.get('/:productImageName', async (req, res, next) => {
  try {
    const safeName = path.basename(req.params.productImageName);
    const dbImage = await ProductImage.findOne({ filename: safeName });
    if (dbImage && dbImage.data) {
      res.set('Content-Type', dbImage.contentType || 'image/jpeg');
      res.set('Cache-Control', 'public, max-age=31536000, immutable');
      return res.status(200).send(dbImage.data);
    }

    const localPath = path.join(uploadDir, safeName);
    if (fs.existsSync(localPath)) {
      return res.sendFile(localPath);
    }
    const fallbackPath = path.join(FALLBACK_IMAGE_DIR, safeName);
    if (fs.existsSync(fallbackPath)) {
      return res.sendFile(fallbackPath);
    }
    return res.status(404).json({ success: false, responseMessage: 'Image not found' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
