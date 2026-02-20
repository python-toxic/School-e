const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const studentCtrl = require('../controllers/studentController');

// Create student (frontend compatibility)
router.post('/', auth, authorize(['admin','super-admin']), studentCtrl.createFromFrontend);

// List students by class & section (used by frontend)
// Allow teachers to list students in their classes as well
router.get('/class/:class/section/:section', auth, authorize(['admin','super-admin','teacher']), studentCtrl.listByClassSection);

// Admin: list, get, update, delete
router.get('/', auth, authorize(['admin','super-admin']), studentCtrl.listAll);
router.get('/:id', auth, authorize(['admin','super-admin']), studentCtrl.get);
router.patch('/:id', auth, authorize(['admin','super-admin']), studentCtrl.update);
router.delete('/:id', auth, authorize(['admin','super-admin']), studentCtrl.delete);

module.exports = router;
