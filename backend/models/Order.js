const mongoose = require('mongoose');
const { DeliveryStatus, DeliveryTime } = require('../config/constants');

const orderSchema = new mongoose.Schema(
  {
    orderId: { type: String, required: true, index: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    quantity: { type: Number, default: 1 },
    orderTime: { type: String, default: '' },
    status: { type: String, default: DeliveryStatus.PENDING },
    deliveryPerson: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    deliveryTime: { type: String, default: DeliveryTime.DEFAULT },
    deliveryDate: { type: String, default: DeliveryStatus.PENDING },
    deliveryStatus: { type: String, default: DeliveryStatus.PENDING },
    productOffer: { type: mongoose.Schema.Types.ObjectId, ref: 'ProductOffer', default: null },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform: (_doc, ret) => {
        ret.id = ret._id.toString();
        delete ret.__v;
        return ret;
      },
    },
  }
);

module.exports = mongoose.model('Order', orderSchema);
