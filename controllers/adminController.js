// controllers/adminController.js — Admin dashboard statistics

const User  = require('../models/User');
const Food  = require('../models/Food');
const Order = require('../models/Order');

// @desc    Get dashboard statistics for admin panel
// @route   GET /api/admin/dashboard
// @access  Private/Admin
const getDashboardStats = async (req, res) => {
  try {
    // Count totals in parallel using Promise.all for efficiency
    const [totalUsers, totalFoods, totalOrders, orders] = await Promise.all([
      User.countDocuments({ role: 'user' }),
      Food.countDocuments(),
      Order.countDocuments(),
      Order.find().select('totalAmount status')
    ]);

    // Revenue = sum of totalAmount for all Delivered orders
    const revenue = orders
      .filter(o => o.status === 'Delivered')
      .reduce((acc, o) => acc + o.totalAmount, 0);

    // Count how many orders are in each status
    const statusCounts = {
      Placed:          orders.filter(o => o.status === 'Placed').length,
      Confirmed:       orders.filter(o => o.status === 'Confirmed').length,
      Preparing:       orders.filter(o => o.status === 'Preparing').length,
      'Out for Delivery': orders.filter(o => o.status === 'Out for Delivery').length,
      Delivered:       orders.filter(o => o.status === 'Delivered').length,
      Cancelled:       orders.filter(o => o.status === 'Cancelled').length
    };

    res.json({
      success: true,
      stats: {
        totalUsers,
        totalFoods,
        totalOrders,
        revenue,
        statusCounts
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getDashboardStats };
