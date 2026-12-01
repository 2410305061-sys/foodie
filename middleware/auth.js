// middleware/auth.js — JWT authentication middleware
// Protects routes by verifying the Bearer token sent in the Authorization header.

const jwt = require('jsonwebtoken');
const User = require('../models/User');

// protect: ensures the user is logged in
const protect = async (req, res, next) => {
  let token;

  // JWT is sent as: Authorization: Bearer <token>
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ success: false, message: 'Not authorized, no token' });
  }

  try {
    // Verify the token using our secret. If it's expired or tampered, this throws.
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach the user object to req so controllers can use it
    req.user = await User.findById(decoded.id).select('-password');
    next();
  } catch (error) {
    res.status(401).json({ success: false, message: 'Not authorized, invalid token' });
  }
};

// adminOnly: runs AFTER protect; checks the user's role
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ success: false, message: 'Admin access required' });
  }
};

module.exports = { protect, adminOnly };
