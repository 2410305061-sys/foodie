// utils/generateToken.js — Creates a signed JWT for a user
// The token encodes the user's _id and expires in 7 days.

const jwt = require('jsonwebtoken');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '7d'
  });
};

module.exports = generateToken;
