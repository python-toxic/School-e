const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const employeeController = require('../controllers/employeeController');

// Only admin/super-admin should manage staff lists
router.get('/', auth, authorize(['admin','super-admin']), employeeController.listTeachers);
router.post('/', auth, authorize(['admin','super-admin']), employeeController.createTeacher);
router.post('/:id/reset-password', auth, authorize(['admin','super-admin']), employeeController.resetTeacherPassword);

module.exports = router;
