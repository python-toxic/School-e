const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const studentCtrl = require('../controllers/studentController');

// Create student (frontend compatibility)
router.post('/', auth, authorize(['admin','super-admin']), studentCtrl.createFromFrontend);

// List students by class & section (used by frontend)
router.get('/class/:class/section/:section', auth, authorize(['admin','super-admin']), studentCtrl.listByClassSection);

module.exports = router;
