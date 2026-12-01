// config/db.js — MongoDB Atlas connection using Mongoose
// Called once at server startup. Exits the process if connection fails.

const mongoose = require('mongoose');

// Use Google DNS to bypass restrictive network DNS servers
const dns = require('dns');
dns.setDefaultResultOrder('ipv4first');
dns.setServers(['8.8.8.8', '8.8.4.4']);

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`✅ MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB connection failed: ${error.message}`);
    // Exit with failure code so Render can restart the service
    process.exit(1);
  }
};

module.exports = connectDB;
