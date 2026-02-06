const express = require('express');
const router = express.Router();
const { approveWithdraw, rejectWithdraw } = require('../controllers/adminController');
const adminAuth = require('../middleware/adminAuth');

// Approve withdraw request
router.put('/withdraw/approve/:id', adminAuth, approveWithdraw);

// Reject withdraw request
router.put('/withdraw/reject/:id', adminAuth, rejectWithdraw);

module.exports = router;

