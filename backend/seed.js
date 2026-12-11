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
      { name: 'Collectibles', description: 'Rare coins, trading cards, comics, and memorabilia', status: CategoryStatus.ACTIVE },
      { name: 'Watches & Luxury', description: 'Luxury timepieces and certified pre-owned watches', status: CategoryStatus.ACTIVE },
      { name: 'Art & Antiques', description: 'Fine paintings, sculptures, and antique pieces', status: CategoryStatus.ACTIVE },
      { name: 'Jewelry & Gemstones', description: 'Fine jewelry, diamond rings, and precious gemstones', status: CategoryStatus.ACTIVE },
      { name: 'Vehicles & Automotive', description: 'Classic cars, luxury sedans, and motorcycles', status: CategoryStatus.ACTIVE },
      { name: 'Real Estate & Property', description: 'Luxury villas, penthouses, and investment properties', status: CategoryStatus.ACTIVE },
      { name: 'Home & Furniture', description: 'Antique and modern furniture pieces', status: CategoryStatus.ACTIVE },
      { name: 'Mobile', description: 'Smartphones, 5G devices, and mobile accessories', status: CategoryStatus.ACTIVE },
      { name: 'Laptop', description: 'Ultrabooks, gaming laptops, and workstations', status: CategoryStatus.ACTIVE },
      { name: 'Fashion & Lifestyle', description: 'Apparel, footwear, bags, and accessories', status: CategoryStatus.ACTIVE },
      { name: 'Home & Kitchen', description: 'Kitchen appliances, cookware, and smart home gear', status: CategoryStatus.ACTIVE },
      { name: 'Sports & Fitness', description: 'Gym equipment, cycling, and outdoor gear', status: CategoryStatus.ACTIVE },
      { name: 'Books & Stationery', description: 'Rare editions, bestsellers, and luxury pens', status: CategoryStatus.ACTIVE },
      { name: 'Industrial & Tools', description: 'Power tools, machinery, and workshop equipment', status: CategoryStatus.ACTIVE },
      { name: 'Beauty and personal Care', description: 'Skincare, haircare, fragrances, and grooming', status: CategoryStatus.ACTIVE },
    ]);
    console.log('Seeded Categories:', cats.length);
  }

  console.log('Seed complete.');
  process.exit(0);
};

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
