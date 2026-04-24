const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// POST /api/auth/login
// Generates OTP
router.post('/login', async (req, res) => {
  try {
    const { email, isLogin } = req.body;
    
    // Strict Email Regex Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: 'Please enter a valid email address format' });
    }

    let user = await User.findOne({ email });

    if (isLogin) {
      if (!user) {
        return res.status(404).json({ message: 'Invalid email. No account found with this email.Please signup' });
      }
      const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
      user.otp = generatedOtp;
      await user.save();
      
      return res.status(200).json({ 
        message: 'OTP sent successfully', 
        email,
        mockOtp: generatedOtp 
      });
    } else {
      if (user) {
        return res.status(400).json({ message: 'User already exists. Please login instead.' });
      }
      // Create user without OTP initially
      await User.create({ email, otp: null });
      return res.status(201).json({ message: 'Account created successfully.' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/auth/verify
// Verifies OTP
router.post('/verify', async (req, res) => {
  try {
    const { email, otp } = req.body;
    
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (user.otp !== otp) {
      return res.status(400).json({ message: 'Please enter a valid OTP' });
    }

    // Clear OTP after successful login
    user.otp = null;
    await user.save();

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'secret123', {
      expiresIn: '30d',
    });

    res.status(200).json({ token, user });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
