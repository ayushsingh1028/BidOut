require('dotenv').config();
const assert = require('assert');
const http = require('http');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const app = require('../server');
const connectDB = require('../config/db');
const User = require('../models/User');
const Address = require('../models/Address');
const Category = require('../models/Category');
const Product = require('../models/Product');
const ProductOffer = require('../models/ProductOffer');
const Order = require('../models/Order');
const WalletTransaction = require('../models/WalletTransaction');
const { settleExpiredAuctions } = require('../services/auctionScheduler');
const { UserRole, UserStatus, ProductStatus } = require('../config/constants');

let server;
let baseUrl;

const request = async (method, path, body = null, token = null) => {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(`${baseUrl}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json();
  return { status: res.status, data };
};

const runTests = async () => {
  process.env.MONGO_URI = 'mongodb://127.0.0.1:27017/online_bidding_system_test';
  await connectDB();

  // Clean test DB
  await Promise.all([
    User.deleteMany({}),
    Address.deleteMany({}),
    Category.deleteMany({}),
    Product.deleteMany({}),
    ProductOffer.deleteMany({}),
    Order.deleteMany({}),
    WalletTransaction.deleteMany({}),
  ]);

  server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, resolve));
  const { port } = server.address();
  baseUrl = `http://127.0.0.1:${port}`;

  try {
    // 1. Health check
    const health = await request('GET', '/api/health');
    assert.strictEqual(health.status, 200);
    assert.strictEqual(health.data.status, 'ok');
    console.log('PASS: Health check');

    // 2. Seed Admin & Login
    const adminAddr = await Address.create({ street: '1 Admin', city: 'Delhi', pincode: 110001 });
    await User.create({
      firstName: 'Test',
      lastName: 'Admin',
      emailId: 'admin@test.com',
      password: await bcrypt.hash('pass123', 10),
      role: UserRole.ROLE_ADMIN,
      status: UserStatus.ACTIVE,
      address: adminAddr._id,
    });
    const adminLogin = await request('POST', '/api/user/login', {
      emailId: 'admin@test.com',
      password: 'pass123',
      role: UserRole.ROLE_ADMIN,
    });
    assert.strictEqual(adminLogin.status, 200);
    assert.strictEqual(adminLogin.data.success, true);
    assert.ok(adminLogin.data.jwtToken);
    const adminToken = adminLogin.data.jwtToken;
    console.log('PASS: Admin login & JWT');

    // 3. Category CRUD
    const addCat = await request('POST', '/api/category/add', { name: 'Watches', description: 'Luxury watches' }, adminToken);
    assert.strictEqual(addCat.status, 200);
    assert.strictEqual(addCat.data.success, true);

    const fetchCats = await request('GET', '/api/category/fetch/all');
    assert.strictEqual(fetchCats.status, 200);
    assert.strictEqual(fetchCats.data.categories.length, 1);
    const categoryId = fetchCats.data.categories[0].id;
    console.log('PASS: Category add & fetch');

    // 4. Register Seller, Customer, Delivery Person
    const regSeller = await request('POST', '/api/user/register', {
      firstName: 'Sam',
      lastName: 'Seller',
      emailId: 'seller@test.com',
      password: 'pass123',
      phoneNo: '9876543210',
      role: UserRole.ROLE_SELLER,
      street: '10 Market',
      city: 'Mumbai',
      pincode: 400001,
    });
    assert.strictEqual(regSeller.status, 200);

    const sellerLogin = await request('POST', '/api/user/login', {
      emailId: 'seller@test.com',
      password: 'pass123',
      role: UserRole.ROLE_SELLER,
    });
    const sellerId = sellerLogin.data.user.id;

    const regCustomer = await request('POST', '/api/user/register', {
      firstName: 'Cathy',
      lastName: 'Buyer',
      emailId: 'buyer@test.com',
      password: 'pass123',
      phoneNo: '9123456789',
      role: UserRole.ROLE_CUSTOMER,
      street: '20 Park',
      city: 'Pune',
      pincode: 411001,
    });
    assert.strictEqual(regCustomer.status, 200);

    const buyerLogin = await request('POST', '/api/user/login', {
      emailId: 'buyer@test.com',
      password: 'pass123',
      role: UserRole.ROLE_CUSTOMER,
    });
    const buyerId = buyerLogin.data.user.id;

    const regDelivery = await request('POST', '/api/user/register', {
      firstName: 'Dan',
      lastName: 'Delivery',
      emailId: 'delivery@test.com',
      password: 'pass123',
      phoneNo: '9000000000',
      role: UserRole.ROLE_DELIVERY,
      sellerId,
      street: '30 Hub',
      city: 'Mumbai',
      pincode: 400002,
    });
    assert.strictEqual(regDelivery.status, 200);

    const deliveryLogin = await request('POST', '/api/user/login', {
      emailId: 'delivery@test.com',
      password: 'pass123',
      role: UserRole.ROLE_DELIVERY,
    });
    const deliveryId = deliveryLogin.data.user.id;
    const deliveryToken = deliveryLogin.data.jwtToken;
    console.log('PASS: User registrations & logins (Seller, Customer, Delivery)');

    // 5. Wallet top-up
    const walletRes = await request('PUT', '/api/user/update/wallet', { id: buyerId, walletAmount: 5000 });
    assert.strictEqual(walletRes.status, 200);
    assert.strictEqual(walletRes.data.success, true);
    console.log('PASS: Customer wallet top-up');

    // 6. Create Product (expired endDate for settlement test + live product for recommendations)
    const expiredProduct = await Product.create({
      name: 'Omega Seamaster',
      description: 'Automatic wristwatch',
      price: 1000,
      category: categoryId,
      quantity: 1,
      status: ProductStatus.AVAILABLE,
      endDate: String(Date.now() + 60000),
      seller: sellerId,
    });

    await Product.create({
      name: 'Rolex Submariner',
      description: 'Diver watch',
      price: 5000,
      category: categoryId,
      quantity: 1,
      status: ProductStatus.AVAILABLE,
      endDate: String(Date.now() + 86400000),
      seller: sellerId,
    });

    const allProducts = await request('GET', '/api/product/fetch/all');
    assert.strictEqual(allProducts.status, 200);
    assert.strictEqual(allProducts.data.products.length, 2);
    console.log('PASS: Product creation & fetch');

    // 7. Bid validation & placement
    const lowBid = await request('POST', '/api/product/offer/add', {
      userId: buyerId,
      productId: expiredProduct._id.toString(),
      amount: 500,
    });
    assert.strictEqual(lowBid.status, 400);

    const overWalletBid = await request('POST', '/api/product/offer/add', {
      userId: buyerId,
      productId: expiredProduct._id.toString(),
      amount: 10000,
    });
    assert.strictEqual(overWalletBid.status, 400);

    const validBid = await request('POST', '/api/product/offer/add', {
      userId: buyerId,
      productId: expiredProduct._id.toString(),
      amount: 1500,
    });
    assert.strictEqual(validBid.status, 200);
    assert.strictEqual(validBid.data.success, true);
    console.log('PASS: Bid validation & placement');

    // 8. Auction settlement & Order creation
    await Product.findByIdAndUpdate(expiredProduct._id, { endDate: String(Date.now() - 1000) });
    await settleExpiredAuctions();

    const settledProduct = await Product.findById(expiredProduct._id);
    assert.strictEqual(settledProduct.status, ProductStatus.SOLD);

    const buyerOrders = await request('GET', `/api/order/fetch/user-wise?userId=${buyerId}`);
    assert.strictEqual(buyerOrders.status, 200);
    assert.strictEqual(buyerOrders.data.orders.length, 1);
    const orderId = buyerOrders.data.orders[0].orderId;

    const updatedBuyer = await User.findById(buyerId);
    const updatedSeller = await User.findById(sellerId);
    assert.strictEqual(updatedBuyer.walletAmount, 3500);
    assert.strictEqual(updatedSeller.walletAmount, 1500);
    console.log('PASS: Auction settlement, order creation & wallet transfer');

    // 9. Delivery assignment & status update
    const assignRes = await request('PUT', '/api/order/assign/delivery-person', { orderId, deliveryId });
    assert.strictEqual(assignRes.status, 200);

    const deliverRes = await request(
      'PUT',
      '/api/order/update/delivery-status',
      { orderId, deliveryId, deliveryStatus: 'Delivered', deliveryTime: 'Morning', deliveryDate: '2026-12-12' },
      deliveryToken
    );
    assert.strictEqual(deliverRes.status, 200);
    assert.strictEqual(deliverRes.data.orders[0].deliveryStatus, 'Delivered');
    console.log('PASS: Delivery assignment & status update');

    // 10. Recommendations & Chatbot
    const recRes = await request('POST', '/api/recommendations', {
      recentlyViewedItems: [],
      viewedCategories: ['Watches'],
      searchKeywords: ['Rolex'],
    });
    assert.strictEqual(recRes.status, 200);
    assert.strictEqual(recRes.data.recommendedItems.length, 1);

    const chatRes = await request('POST', '/api/chatbot/ask', {
      userQuery: 'hello',
      userRole: 'guest',
      currentPage: 'homepage',
    });
    assert.strictEqual(chatRes.status, 200);
    assert.ok(chatRes.data.reply);
    console.log('PASS: Recommendations & Chatbot');

    console.log('\nALL 10 INTEGRATION TESTS PASSED!');
  } finally {
    await mongoose.connection.dropDatabase();
    await mongoose.disconnect();
    await new Promise((resolve) => server.close(resolve));
  }
};

runTests().catch((err) => {
  console.error('TEST FAILED:', err);
  process.exit(1);
});
