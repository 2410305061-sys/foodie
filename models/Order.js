// models/Order.js — Mongoose schema for customer orders
// An order links a user to multiple food items with quantity and total price.

const mongoose = require('mongoose');

// Each item in the cart becomes an orderItem
const orderItemSchema = new mongoose.Schema({
  food: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Food',
    required: true
  },
  name:     { type: String,  required: true },
  price:    { type: Number,  required: true },
  quantity: { type: Number,  required: true, min: 1 },
  image:    { type: String }
});

const orderSchema = new mongoose.Schema(
  {
    // The customer who placed the order
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    items: [orderItemSchema],

    // Delivery details provided at checkout
    deliveryAddress: {
      name:    { type: String, required: true },
      phone:   { type: String, required: true },
      address: { type: String, required: true },
      city:    { type: String, required: true },
      pincode: { type: String, required: true }
    },

    paymentMethod: {
      type: String,
      enum: ['Cash on Delivery', 'Online'],
      default: 'Cash on Delivery'
    },

    // Pricing breakdown
    subtotal:        { type: Number, required: true },
    deliveryCharge:  { type: Number, default: 40 },
    totalAmount:     { type: Number, required: true },

    // Order lifecycle status
    status: {
      type: String,
      enum: ['Placed', 'Confirmed', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled'],
      default: 'Placed'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Order', orderSchema);
