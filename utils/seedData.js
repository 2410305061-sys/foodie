// utils/seedData.js — Seeds initial food items and an admin user into MongoDB
// Run with: node utils/seedData.js
// This script is for setup only. Never run in production without clearing first.

// Force Google DNS to bypass network restrictions
const dns = require('dns');
dns.setDefaultResultOrder('ipv4first');
dns.setServers(['8.8.8.8', '8.8.4.4']);

const mongoose = require('mongoose');
const dotenv   = require('dotenv');
const bcrypt   = require('bcryptjs');
const Food     = require('../models/Food');
const User     = require('../models/User');

dotenv.config({ path: require('path').join(__dirname, '../.env') });

const foods = [
  {
    name: 'Margherita Pizza',
    description: 'Classic pizza with fresh tomato sauce, mozzarella cheese, and basil leaves on a crispy crust.',
    price: 299,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600',
    category: 'Pizza',
    rating: 4.5,
    preparationTime: 25,
    orderCount: 150
  },
  {
    name: 'Pepperoni Pizza',
    description: 'Loaded with premium pepperoni slices, mozzarella, and our signature tomato sauce.',
    price: 349,
    image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=600',
    category: 'Pizza',
    rating: 4.7,
    preparationTime: 30,
    orderCount: 200
  },
  {
    name: 'Classic Beef Burger',
    description: 'Juicy 100% beef patty, lettuce, tomato, pickles, and secret sauce in a brioche bun.',
    price: 199,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600',
    category: 'Burger',
    rating: 4.6,
    preparationTime: 15,
    orderCount: 300
  },
  {
    name: 'Chicken Burger',
    description: 'Crispy fried chicken fillet with coleslaw, jalapeños, and chipotle mayo.',
    price: 179,
    image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=600',
    category: 'Burger',
    rating: 4.4,
    preparationTime: 15,
    orderCount: 250
  },
  {
    name: 'Spaghetti Carbonara',
    description: 'Al dente spaghetti tossed with creamy egg sauce, pancetta, and Parmesan cheese.',
    price: 249,
    image: 'https://images.unsplash.com/photo-1546549032-9571cd6b27df?w=600',
    category: 'Pasta',
    rating: 4.5,
    preparationTime: 20,
    orderCount: 120
  },
  {
    name: 'Penne Arrabbiata',
    description: 'Penne pasta in a spicy tomato and garlic sauce with fresh parsley.',
    price: 219,
    image: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=600',
    category: 'Pasta',
    rating: 4.3,
    preparationTime: 20,
    orderCount: 90
  },
  {
    name: 'Salmon Sushi Roll',
    description: 'Fresh Atlantic salmon, avocado, and cucumber wrapped in seasoned sushi rice and nori.',
    price: 399,
    image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=600',
    category: 'Sushi',
    rating: 4.8,
    preparationTime: 20,
    orderCount: 180
  },
  {
    name: 'Tuna Sashimi',
    description: 'Premium bluefin tuna slices served with wasabi, pickled ginger, and soy sauce.',
    price: 449,
    image: 'https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=600',
    category: 'Sushi',
    rating: 4.9,
    preparationTime: 15,
    orderCount: 100
  },
  {
    name: 'Caesar Salad',
    description: 'Romaine lettuce, croutons, Parmesan shavings, and classic Caesar dressing.',
    price: 169,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600',
    category: 'Salad',
    rating: 4.3,
    preparationTime: 10,
    orderCount: 80
  },
  {
    name: 'Chocolate Lava Cake',
    description: 'Warm chocolate cake with a gooey molten center, served with vanilla ice cream.',
    price: 149,
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600',
    category: 'Dessert',
    rating: 4.9,
    preparationTime: 15,
    orderCount: 220
  },
  {
    name: 'Mango Lassi',
    description: 'Thick and creamy yogurt-based drink blended with fresh Alphonso mangoes.',
    price: 89,
    image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=600',
    category: 'Drinks',
    rating: 4.6,
    preparationTime: 5,
    orderCount: 310
  },
  {
    name: 'Butter Chicken',
    description: 'Tender chicken cooked in a rich, creamy tomato-based sauce with aromatic spices.',
    price: 279,
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600',
    category: 'Indian',
    rating: 4.7,
    preparationTime: 25,
    orderCount: 400
  },
  {
    name: 'Paneer Tikka',
    description: 'Marinated cottage cheese cubes grilled in a tandoor, served with mint chutney.',
    price: 229,
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600',
    category: 'Indian',
    rating: 4.5,
    preparationTime: 20,
    orderCount: 190
  },
  {
    name: 'Kung Pao Chicken',
    description: 'Stir-fried chicken with peanuts, vegetables, and dried chili in a tangy sauce.',
    price: 259,
    image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=600',
    category: 'Chinese',
    rating: 4.4,
    preparationTime: 20,
    orderCount: 160
  },
  {
    name: 'Club Sandwich',
    description: 'Triple-decker sandwich with grilled chicken, bacon, egg, lettuce, and tomato.',
    price: 189,
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600',
    category: 'Sandwich',
    rating: 4.3,
    preparationTime: 10,
    orderCount: 140
  }
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected for seeding...');

    // Clear existing data
    await Food.deleteMany();
    await User.deleteMany({ role: 'admin' });

    // Insert food items
    await Food.insertMany(foods);
    console.log(`✅ ${foods.length} food items seeded`);

    // Create admin user — use save() with pre-hashing bypass
    // We use insertMany directly to skip the pre-save hook (which would double-hash)
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin123', salt);
    await User.collection.insertOne({
      name:      'Admin User',
      email:     'admin@foodiehub.com',
      password:  hashedPassword,
      phone:     '',
      address:   '',
      role:      'admin',
      createdAt: new Date(),
      updatedAt: new Date()
    });
    console.log('✅ Admin user created: admin@foodiehub.com / admin123');

    process.exit(0);
  } catch (err) {
    console.error('Seeding failed:', err);
    process.exit(1);
  }
};

seed();
