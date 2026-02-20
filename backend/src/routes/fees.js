const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const feeController = require('../controllers/feeController');

// Student: view their own fees
router.get('/my-fees', auth, feeController.getMyFees);

// Admin/teacher: view fee summary for a class and section
router.get('/class/:class/section/:section', auth, authorize(['admin','super-admin','teacher']), feeController.getClassFees);

module.exports = router;
