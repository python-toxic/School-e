const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const classCtrl = require('../controllers/classController');

// Allow teachers to read class lists so they can view assigned classes
router.get('/', auth, authorize(['admin','super-admin','teacher']), classCtrl.listClasses);
router.post('/', auth, authorize(['admin','super-admin']), classCtrl.createClass);
router.put('/:id/teacher', auth, authorize(['admin','super-admin']), classCtrl.assignTeacher);
router.put('/:id/fees', auth, authorize(['admin','super-admin']), classCtrl.updateFees);

module.exports = router;
