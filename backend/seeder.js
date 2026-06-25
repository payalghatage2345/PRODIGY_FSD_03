const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const User = require('./models/User');
const Product = require('./models/Product');

const SAMPLE_PRODUCTS = [
  {
    name: 'Sony WH-1000XM5 Wireless Headphones',
    description: 'Industry-leading noise canceling with Dual Noise Sensor technology. Next-level music with Auto NC Optimizer. Crystal-clear hands-free calling with 8 microphones. Up to 30-hour battery life.',
    price: 24999,
    category: 'Electronics',
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
    stock: 50,
    ratings: 4.8,
    numReviews: 324,
    isFeatured: true,
  },
  {
    name: 'Apple iPad Pro 11-inch (M2)',
    description: 'The ultimate iPad experience with M2 chip, Liquid Retina display, and all-day battery. Available in Silver and Space Gray. Compatible with Apple Pencil (2nd gen).',
    price: 71900,
    category: 'Electronics',
    imageUrl: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&q=80',
    stock: 20,
    ratings: 4.9,
    numReviews: 891,
    isFeatured: true,
  },
  {
    name: 'Nike Air Max 270 Running Shoes',
    description: 'The Nike Air Max 270 delivers visible cushioning under every step. Originally designed for lifestyle use, this shoe has a Max Air unit in the heel for a super-smooth ride.',
    price: 7995,
    category: 'Sports',
    imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
    stock: 100,
    ratings: 4.5,
    numReviews: 567,
    isFeatured: false,
  },
  {
    name: 'The Lean Startup - Eric Ries',
    description: 'The international bestseller — redefining the art of building and launching a startup. Essential reading for any entrepreneur or innovator who wants to build sustainable businesses.',
    price: 499,
    category: 'Books',
    imageUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&q=80',
    stock: 200,
    ratings: 4.7,
    numReviews: 1204,
    isFeatured: false,
  },
  {
    name: 'Xiaomi Smart Home Robot Vacuum',
    description: 'Smart robot vacuum with 4000Pa suction power, LiDAR navigation, multi-floor mapping, and app control. Auto-empty base for 60-day hands-free operation.',
    price: 18999,
    category: 'Home & Garden',
    imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    stock: 30,
    ratings: 4.3,
    numReviews: 213,
    isFeatured: true,
  },
  {
    name: "Levi's 511 Slim Fit Jeans",
    description: "Levi's 511 Slim Fit Jeans sit below waist and fit slim through thigh and leg. Stretch twill for all-day comfort. 99% Cotton, 1% Elastane.",
    price: 2499,
    category: 'Clothing',
    imageUrl: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80',
    stock: 150,
    ratings: 4.4,
    numReviews: 789,
    isFeatured: false,
  },
  {
    name: 'Boat Airdopes 141 TWS Earbuds',
    description: 'True wireless stereo earbuds with BEAST Mode for low latency gaming, ENx Technology for clear calls, 42H total playback, and IPX4 water resistance.',
    price: 1299,
    category: 'Electronics',
    imageUrl: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&q=80',
    stock: 300,
    ratings: 4.2,
    numReviews: 4521,
    isFeatured: false,
  },
  {
    name: 'L\'Oreal Paris Revitalift Face Serum',
    description: 'Anti-aging face serum with 1.5% Pure Hyaluronic Acid and Vitamin C. Deeply hydrates skin, visibly reduces wrinkles, and brightens complexion in 4 weeks.',
    price: 699,
    category: 'Beauty',
    imageUrl: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&q=80',
    stock: 80,
    ratings: 4.6,
    numReviews: 2341,
    isFeatured: false,
  },
  {
    name: 'LEGO Classic Creative Bricks Set',
    description: '1500 pieces of colorful LEGO bricks in 33 colors for unlimited creative building. Perfect for children ages 4 and up. Includes ideas booklet.',
    price: 3499,
    category: 'Toys',
    imageUrl: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600&q=80',
    stock: 60,
    ratings: 4.8,
    numReviews: 1876,
    isFeatured: true,
  },
  {
    name: 'Tata Sampann Chana Dal 1kg',
    description: 'Premium quality chana dal sourced from the best farms. Rich in protein and fiber. No artificial colors or preservatives. Ideal for dal, chilla, and Indian curries.',
    price: 89,
    category: 'Food & Grocery',
    imageUrl: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&q=80',
    stock: 500,
    ratings: 4.3,
    numReviews: 3201,
    isFeatured: false,
  },
  {
    name: 'Prestige Electric Kettle 1.5L',
    description: 'Stainless steel electric kettle with auto-shutoff, boil-dry protection, and 360-degree rotating base. 1500W power for rapid boiling. Cordless for easy serving.',
    price: 899,
    category: 'Home & Garden',
    imageUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&q=80',
    stock: 120,
    ratings: 4.4,
    numReviews: 876,
    isFeatured: false,
  },
  {
    name: 'Yoga Mat Anti-Slip 6mm',
    description: 'Premium TPE yoga mat with alignment lines, anti-slip surface, and carrying strap. 183cm × 61cm × 6mm. Eco-friendly, odorless, and sweat-resistant.',
    price: 1299,
    category: 'Sports',
    imageUrl: 'https://images.unsplash.com/photo-1601925228932-c300f1b6e9e0?w=600&q=80',
    stock: 75,
    ratings: 4.5,
    numReviews: 432,
    isFeatured: false,
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB connected for seeding');

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Create admin user
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@prodigystore.com',
      password: 'Admin@123',
      role: 'admin',
      phone: '9876543210',
    });
    console.log(`👤 Admin created: ${admin.email} | Password: Admin@123`);

    // Create test user
    const user = await User.create({
      name: 'Test User',
      email: 'user@prodigystore.com',
      password: 'User@123',
      role: 'user',
      phone: '9876543211',
    });
    console.log(`👤 Test user created: ${user.email} | Password: User@123`);

    // Create products
    const products = await Product.insertMany(SAMPLE_PRODUCTS);
    console.log(`📦 ${products.length} products seeded`);

    console.log('\n✅ Database seeded successfully!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('Admin: admin@prodigystore.com | Admin@123');
    console.log('User:  user@prodigystore.com  | User@123');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error.message);
    process.exit(1);
  }
};

seedDB();
