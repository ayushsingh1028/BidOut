const Product = require('../models/Product');
const ProductOffer = require('../models/ProductOffer');
const Order = require('../models/Order');
const User = require('../models/User');
const WalletTransaction = require('../models/WalletTransaction');
const {
  ProductStatus,
  ProductOfferStatus,
  DeliveryStatus,
  DeliveryTime,
} = require('../config/constants');

const generateOrderId = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

const formatOrderDateTime = (date = new Date()) => {
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(date.getDate())}-${pad(date.getMonth() + 1)}-${date.getFullYear()} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
};

const settleExpiredAuctions = async () => {
  try {
    const nowMs = Date.now();
    const candidateProducts = await Product.find({
      status: { $in: [ProductStatus.AVAILABLE, ProductStatus.CLEARANCE] },
    }).populate('seller');

    const expiredProducts = candidateProducts.filter((p) => {
      const endMs = Number(p.endDate);
      return Number.isFinite(endMs) && endMs > 0 && endMs <= nowMs;
    });

    if (expiredProducts.length === 0) return;

    for (const product of expiredProducts) {
      const offers = await ProductOffer.find({
        product: product._id,
        status: ProductOfferStatus.ACTIVE,
      }).populate('user');

      if (!offers || offers.length === 0) {
        product.status = ProductStatus.PENDING_CLEARANCE;
        await product.save();
        continue;
      }

      // Highest bid wins
      const biggestOffer = offers.reduce((max, curr) =>
        curr.amount > max.amount ? curr : max
      );

      product.status = ProductStatus.SOLD;
      product.buyer = biggestOffer.user._id;
      await product.save();

      for (const offer of offers) {
        offer.status =
          offer._id.toString() === biggestOffer._id.toString()
            ? ProductOfferStatus.WIN
            : ProductOfferStatus.LOSE;
        await offer.save();
      }

      await Order.create({
        orderId: generateOrderId(),
        user: biggestOffer.user._id,
        product: product._id,
        quantity: product.quantity,
        orderTime: formatOrderDateTime(),
        deliveryDate: DeliveryStatus.PENDING,
        deliveryStatus: DeliveryStatus.PENDING,
        deliveryTime: DeliveryTime.DEFAULT,
        productOffer: biggestOffer._id,
        status: DeliveryStatus.PENDING,
      });

      const buyer = await User.findById(biggestOffer.user._id);
      if (buyer) {
        buyer.walletAmount = (buyer.walletAmount || 0) - biggestOffer.amount;
        await buyer.save();

        await WalletTransaction.create({
          user: buyer._id,
          amount: biggestOffer.amount,
          dateTime: String(Date.now()),
          status: 'Success',
          type: 'Payment',
          remarks: `Bought Product: ${product.name}`,
        });
      }

      const seller = await User.findById(product.seller._id || product.seller);
      if (seller) {
        seller.walletAmount = (seller.walletAmount || 0) + biggestOffer.amount;
        await seller.save();

        await WalletTransaction.create({
          user: seller._id,
          amount: biggestOffer.amount,
          dateTime: String(Date.now()),
          status: 'Success',
          type: 'Earnings',
          remarks: `Sold Product: ${product.name}`,
        });
      }
    }
  } catch (error) {
    console.error('Auction scheduler error:', error.message);
  }
};

const startAuctionScheduler = () => {
  settleExpiredAuctions();
  return setInterval(settleExpiredAuctions, 60000);
};

let lastSettledAt = 0;
let settlingPromise = null;

const settleIfNeeded = async () => {
  const now = Date.now();
  if (now - lastSettledAt < 10000) return;
  if (settlingPromise) return settlingPromise;

  settlingPromise = settleExpiredAuctions()
    .then(() => {
      lastSettledAt = Date.now();
    })
    .finally(() => {
      settlingPromise = null;
    });

  return settlingPromise;
};

module.exports = { startAuctionScheduler, settleExpiredAuctions, settleIfNeeded };
