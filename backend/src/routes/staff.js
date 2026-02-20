const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const employeeController = require('../controllers/employeeController');

router.get('/', auth, authorize(['admin','super-admin']), employeeController.listStaff);
router.post('/', auth, authorize(['admin','super-admin']), employeeController.createStaff);

module.exports = router;
