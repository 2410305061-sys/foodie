// server.js — Entry point of FoodieHub backend
// This file sets up Express, connects to MongoDB, and mounts all API routes.

const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load environment variables from .env file
dotenv.config();

// Connect to MongoDB Atlas
connectDB();

const app = express();

// ─── Middleware ───────────────────────────────────────────────────────────────
// CORS: allow requests only from our frontend domain (set in env variable)
app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (mobile apps, curl, Postman)
    if (!origin) return callback(null, true)
    // Allow any localhost port in development
    if (origin.startsWith('http://localhost') || origin.startsWith('http://127.0.0.1')) {
      return callback(null, true)
    }
    // Allow the deployed frontend URL from env
    if (origin === process.env.CLIENT_URL) {
      return callback(null, true)
    }
    // Allow all Vercel deployments
    if (origin.endsWith('.vercel.app')) {
      return callback(null, true)
    }
    callback(new Error('Not allowed by CORS'))
  },
  credentials: true
}));

// Parse incoming JSON request bodies
app.use(express.json());

// ─── Routes ───────────────────────────────────────────────────────────────────
app.use('/api/auth',   require('./routes/auth'));
app.use('/api/foods',  require('./routes/foods'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/admin',  require('./routes/admin'));

// Health check — useful when Render pings the server to keep it alive
app.get('/', (req, res) => {
  res.json({
    message: '🍕 FoodieHub API is live!',
    version: '1.0.0',
    status: 'ok'
  });
});

// ─── Global Error Handler ─────────────────────────────────────────────────────
// Any unhandled errors thrown in controllers are caught here
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err.message);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

// ─── Start Server ─────────────────────────────────────────────────────────────
// Render injects PORT dynamically; fallback to 5000 for local dev
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
