require('dotenv').config();
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');
const User = require('./models/User');
const Address = require('./models/Address');
const Category = require('./models/Category');
const Product = require('./models/Product');
const { UserRole, UserStatus, CategoryStatus, ProductStatus } = require('./config/constants');

const seed = async () => {
  await connectDB();

  const adminEmail = 'admin@biddingsystem.com';
  let admin = await User.findOne({ emailId: adminEmail });
  if (!admin) {
    const addr = await Address.create({ street: '100 Admin Plaza', city: 'Mumbai', pincode: 400001 });
    admin = await User.create({
      firstName: 'System',
      lastName: 'Admin',
      emailId: adminEmail,
      password: await bcrypt.hash('admin123', 10),
      phoneNo: '9999999999',
      role: UserRole.ROLE_ADMIN,
      address: addr._id,
      walletAmount: 0,
      status: UserStatus.ACTIVE,
    });
    console.log('Seeded Admin:', adminEmail);
  }

  const sellerEmail = 'seller@biddingsystem.com';
  let seller = await User.findOne({ emailId: sellerEmail });
  if (!seller) {
    const addr = await Address.create({ street: '42 Market Street', city: 'Pune', pincode: 411001 });
    seller = await User.create({
      firstName: 'Demo',
      lastName: 'Seller',
      emailId: sellerEmail,
      password: await bcrypt.hash('seller123', 10),
      phoneNo: '9888888888',
      role: UserRole.ROLE_SELLER,
      address: addr._id,
      walletAmount: 0,
      status: UserStatus.ACTIVE,
    });
    console.log('Seeded Seller:', sellerEmail);
  }

  const customerEmail = 'customer@biddingsystem.com';
  let customer = await User.findOne({ emailId: customerEmail });
  if (!customer) {
    const addr = await Address.create({ street: '12 Lake Road', city: 'Bengaluru', pincode: 560001 });
    customer = await User.create({
      firstName: 'Demo',
      lastName: 'Customer',
      emailId: customerEmail,
      password: await bcrypt.hash('customer123', 10),
      phoneNo: '9777777777',
      role: UserRole.ROLE_CUSTOMER,
      address: addr._id,
      walletAmount: 50000,
      status: UserStatus.ACTIVE,
    });
    console.log('Seeded Customer:', customerEmail);
  }

  const categoryCount = await Category.countDocuments({ status: CategoryStatus.ACTIVE });
  if (categoryCount === 0) {
    const cats = await Category.insertMany([
      { name: 'Electronics', description: 'Smartphones, laptops, cameras, and gadgets', status: CategoryStatus.ACTIVE },
      { name: 'Watches', description: 'Luxury and vintage wristwatches', status: CategoryStatus.ACTIVE },
      { name: 'Art & Collectibles', description: 'Paintings, sculptures, and rare collectibles', status: CategoryStatus.ACTIVE },
      { name: 'Home & Furniture', description: 'Antique and modern furniture pieces', status: CategoryStatus.ACTIVE },
    ]);
    console.log('Seeded Categories:', cats.length);

    const futureEnd = String(Date.now() + 7 * 24 * 60 * 60 * 1000);
    await Product.insertMany([
      {
        name: 'Vintage Mechanical Chronograph',
        description: 'Classic stainless steel mechanical watch in mint condition.',
        price: 12000,
        category: cats[1]._id,
        quantity: 1,
        status: ProductStatus.AVAILABLE,
        endDate: futureEnd,
        seller: seller._id,
      },
      {
        name: 'Mirrorless 4K Camera Kit',
        description: '24MP mirrorless camera with 35mm f/1.8 prime lens.',
        price: 35000,
        category: cats[0]._id,
        quantity: 1,
        status: ProductStatus.AVAILABLE,
        endDate: futureEnd,
        seller: seller._id,
      },
    ]);
    console.log('Seeded sample Products');
  }

  console.log('Seed complete.');
  process.exit(0);
};

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
