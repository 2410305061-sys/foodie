// controllers/foodController.js — CRUD operations for food items

const Food = require('../models/Food');

// @desc    Get all available food items with optional search, category & sort filters
// @route   GET /api/foods?search=pizza&category=Pizza&sort=price&order=asc
// @access  Public
const getFoods = async (req, res) => {
  try {
    const { search, category, sort, order, minPrice, maxPrice } = req.query;

    // Build a dynamic filter object
    let filter = { available: true };

    // Text search on name and description
    if (search) {
      filter.$or = [
        { name:        { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    // Category filter
    if (category && category !== 'All') {
      filter.category = category;
    }

    // Price range filter
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    // Build sort object
    let sortObj = { createdAt: -1 }; // default: newest first
    if (sort === 'price') {
      sortObj = { price: order === 'desc' ? -1 : 1 };
    } else if (sort === 'rating') {
      sortObj = { rating: -1 };
    } else if (sort === 'popular') {
      sortObj = { orderCount: -1 };
    }

    const foods = await Food.find(filter).sort(sortObj);
    res.json({ success: true, count: foods.length, foods });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single food item by ID
// @route   GET /api/foods/:id
// @access  Public
const getFoodById = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);
    if (!food) {
      return res.status(404).json({ success: false, message: 'Food item not found' });
    }
    res.json({ success: true, food });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create a new food item (Admin only)
// @route   POST /api/foods
// @access  Private/Admin
const createFood = async (req, res) => {
  try {
    const food = await Food.create(req.body);
    res.status(201).json({ success: true, message: 'Food item created', food });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Update a food item (Admin only)
// @route   PUT /api/foods/:id
// @access  Private/Admin
const updateFood = async (req, res) => {
  try {
    const food = await Food.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!food) {
      return res.status(404).json({ success: false, message: 'Food item not found' });
    }
    res.json({ success: true, message: 'Food item updated', food });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Delete a food item (Admin only)
// @route   DELETE /api/foods/:id
// @access  Private/Admin
const deleteFood = async (req, res) => {
  try {
    const food = await Food.findByIdAndDelete(req.params.id);
    if (!food) {
      return res.status(404).json({ success: false, message: 'Food item not found' });
    }
    res.json({ success: true, message: 'Food item deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getFoods, getFoodById, createFood, updateFood, deleteFood };
