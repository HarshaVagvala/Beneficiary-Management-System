const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Beneficiary = require('../models/Beneficiary');
const { authenticateToken, authorizeRole } = require('../middleware/authMiddleware');

router.get('/customers', authenticateToken, authorizeRole('admin'), async (req, res) => {
  try {
    // Explicitly exclude sensitive password field
    const customers = await User.find({ role: 'customer' }).select('-password').sort({ createdAt: -1 });
    res.json(customers);
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve customer details.' });
  }
});

router.get('/stats', authenticateToken, authorizeRole('admin'), async (req, res) => {
  try {
    const totalCustomers = await User.countDocuments({ role: 'customer' });
    const totalBeneficiaries = await Beneficiary.countDocuments();
    res.json({ totalCustomers, totalBeneficiaries });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch dashboard statistics.' });
  }
});

module.exports = router;