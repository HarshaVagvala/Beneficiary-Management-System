const express = require('express');
const router = express.Router();
const Beneficiary = require('../models/Beneficiary');
const { authenticateToken, authorizeRole } = require('../middleware/authMiddleware');

router.post('/beneficiary', authenticateToken, authorizeRole('customer'), async (req, res) => {
  try {
    const { beneficiaryName, bankName, accountNumber, maxLimit } = req.body;

    if (!beneficiaryName || !bankName || !accountNumber || !maxLimit) {
      return res.status(400).json({ error: 'All beneficiary fields are required.' });
    }

    const newBeneficiary = new Beneficiary({
      customerId: req.user.id,
      beneficiaryName,
      bankName,
      accountNumber,
      maxLimit
    });

    await newBeneficiary.save();
    res.status(201).json({ message: 'Beneficiary added successfully!', beneficiary: newBeneficiary });
  } catch (err) {
    res.status(500).json({ error: 'Failed to add beneficiary.' });
  }
});

router.get('/beneficiaries', authenticateToken, authorizeRole('customer'), async (req, res) => {
  try {
    const beneficiaries = await Beneficiary.find({ customerId: req.user.id }).sort({ createdAt: -1 });
    res.json(beneficiaries);
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve beneficiaries.' });
  }
});

module.exports = router;