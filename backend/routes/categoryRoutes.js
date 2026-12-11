const express = require('express');
const mongoose = require('mongoose');
const Category = require('../models/Category');
const Product = require('../models/Product');
const { CategoryStatus, ProductStatus, UserRole } = require('../config/constants');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// POST /api/category/add
router.post('/add', protect, authorize(UserRole.ROLE_ADMIN), async (req, res, next) => {
  try {
    const { name, description } = req.body || {};
    if (!name) {
      return res.status(400).json({ success: false, responseMessage: 'missing input' });
    }

    await Category.create({
      name,
      description: description || '',
      status: CategoryStatus.ACTIVE,
    });

    return res.status(200).json({ success: true, responseMessage: 'Category Added Successful' });
  } catch (err) {
    next(err);
  }
});

// PUT /api/category/update
router.put('/update', protect, authorize(UserRole.ROLE_ADMIN), async (req, res, next) => {
  try {
    const { id, name, description } = req.body || {};
    if (!id || !mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, responseMessage: 'missing category Id' });
    }

    const updated = await Category.findByIdAndUpdate(
      id,
      { name, description, status: CategoryStatus.ACTIVE },
      { new: true }
    );
    if (!updated) {
      return res.status(404).json({ success: false, responseMessage: 'Category not found' });
    }

    return res.status(200).json({ success: true, responseMessage: 'Category Updated Successful' });
  } catch (err) {
    next(err);
  }
});

// GET /api/category/fetch/all
router.get('/fetch/all', async (_req, res, next) => {
  try {
    const categories = await Category.find({ status: CategoryStatus.ACTIVE });
    return res.status(200).json({
      categories,
      success: categories.length > 0,
      responseMessage: categories.length > 0 ? 'Category fetched successful' : 'No Categories found',
    });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/category/delete?categoryId=...
router.delete('/delete', protect, authorize(UserRole.ROLE_ADMIN), async (req, res, next) => {
  try {
    const { categoryId } = req.query;
    if (!categoryId || !mongoose.isValidObjectId(categoryId)) {
      return res.status(400).json({ success: false, responseMessage: 'missing category Id' });
    }

    const category = await Category.findByIdAndUpdate(
      categoryId,
      { status: CategoryStatus.DEACTIVATED },
      { new: true }
    );
    if (!category) {
      return res.status(404).json({ success: false, responseMessage: 'category not found' });
    }

    await Product.updateMany(
      { category: category._id, status: ProductStatus.AVAILABLE },
      { status: ProductStatus.DEACTIVATED }
    );

    return res.status(200).json({ success: true, responseMessage: 'Category Deleted Successful' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
