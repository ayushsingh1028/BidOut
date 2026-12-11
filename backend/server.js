require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');
const { startAuctionScheduler, settleExpiredAuctions } = require('./services/auctionScheduler');

const userRoutes = require('./routes/userRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const productRoutes = require('./routes/productRoutes');
const productOfferRoutes = require('./routes/productOfferRoutes');
const orderRoutes = require('./routes/orderRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const walletRoutes = require('./routes/walletRoutes');
const chatbotRoutes = require('./routes/chatbotRoutes');
const aiRoutes = require('./routes/aiRoutes');
const recommendationRoutes = require('./routes/recommendationRoutes');

const app = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN || true,
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/api/health', (_req, res) => {
  res.status(200).json({ status: 'ok', service: 'online-bidding-system-mern' });
});

// Ensure MongoDB is connected in serverless environments (e.g. Vercel)
app.use('/api', async (_req, _res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    next(err);
  }
});

app.get('/api/cron/settle', async (_req, res, next) => {
  try {
    await settleExpiredAuctions();
    res.status(200).json({ success: true, message: 'Expired auctions settled' });
  } catch (err) {
    next(err);
  }
});

app.use('/api/user', userRoutes);
app.use('/api/category', categoryRoutes);
app.use('/api/product/offer', productOfferRoutes);
app.use('/api/product', productRoutes);
app.use('/api/order', orderRoutes);
app.use('/api/payment', paymentRoutes);
app.use('/api/wallet/transaction', walletRoutes);
app.use('/api/chatbot', chatbotRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/recommendations', recommendationRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 9090;

const startServer = async () => {
  await connectDB();
  startAuctionScheduler();
  app.listen(PORT, () => {
    console.log(`MERN Backend running on http://localhost:${PORT}`);
  });
};

if (require.main === module) {
  startServer();
}

module.exports = app;
