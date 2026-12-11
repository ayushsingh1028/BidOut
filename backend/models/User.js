const mongoose = require('mongoose');
const { UserStatus } = require('../config/constants');

const userSchema = new mongoose.Schema(
  {
    firstName: { type: String, default: '' },
    lastName: { type: String, default: '' },
    emailId: { type: String, required: true, trim: true, lowercase: true },
    password: { type: String, required: true },
    phoneNo: { type: String, default: 'N/A' },
    role: { type: String, required: true },
    address: { type: mongoose.Schema.Types.ObjectId, ref: 'Address', default: null },
    seller: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    walletAmount: { type: Number, default: 0 },
    status: { type: String, default: UserStatus.ACTIVE },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform: (_doc, ret) => {
        ret.id = ret._id.toString();
        delete ret.password;
        delete ret.__v;
        return ret;
      },
    },
  }
);

module.exports = mongoose.model('User', userSchema);
