const mongoose = require('mongoose');

const productImageSchema = new mongoose.Schema(
  {
    filename: { type: String, required: true, unique: true, index: true },
    contentType: { type: String, default: 'image/jpeg' },
    data: { type: Buffer, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('ProductImage', productImageSchema);
