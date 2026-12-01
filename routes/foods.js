// routes/foods.js — Food CRUD routes
const express = require('express');
const router  = express.Router();
const { getFoods, getFoodById, createFood, updateFood, deleteFood } = require('../controllers/foodController');
const { protect, adminOnly } = require('../middleware/auth');

// Public routes — anyone can browse food
router.get('/',    getFoods);
router.get('/:id', getFoodById);

// Admin-only routes — must be logged in AND have role 'admin'
router.post('/',    protect, adminOnly, createFood);
router.put('/:id',  protect, adminOnly, updateFood);
router.delete('/:id', protect, adminOnly, deleteFood);

module.exports = router;
