// routes/orders.js — Order routes
const express = require('express');
const router  = express.Router();
const { placeOrder, getMyOrders, getAllOrders, getOrderById, updateOrderStatus } = require('../controllers/orderController');
const { protect, adminOnly } = require('../middleware/auth');

// All order routes require authentication
router.post('/',             protect, placeOrder);
router.get('/my-orders',     protect, getMyOrders);
router.get('/',              protect, adminOnly, getAllOrders);
router.get('/:id',           protect, getOrderById);
router.put('/:id/status',    protect, adminOnly, updateOrderStatus);

module.exports = router;
