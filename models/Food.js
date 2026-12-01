// models/Food.js — Mongoose schema for food items
// Each food item belongs to a category and has pricing, rating, and availability info.

const mongoose = require('mongoose');

const foodSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Food name is required'],
      trim: true
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: 0
    },
    // We store a URL to the food image (hosted externally or via a CDN)
    image: {
      type: String,
      default: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500'
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['Pizza', 'Burger', 'Pasta', 'Sushi', 'Salad', 'Dessert', 'Drinks', 'Chinese', 'Indian', 'Sandwich']
    },
    rating: {
      type: Number,
      default: 4.0,
      min: 0,
      max: 5
    },
    // preparationTime in minutes
    preparationTime: {
      type: Number,
      default: 20
    },
    available: {
      type: Boolean,
      default: true
    },
    // Track how many times this item was ordered — used for "Popular" sorting
    orderCount: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Food', foodSchema);
