const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const adminCtrl = require('../controllers/adminController');

// Dashboard stats - accessible to admins and super-admins
router.get('/stats', auth, authorize(['admin','super-admin']), adminCtrl.stats);

module.exports = router;
