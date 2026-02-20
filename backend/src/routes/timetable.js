const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const ttCtrl = require('../controllers/timetableController');

// Get timetable for a class
// Allow teachers to view timetable for their class
router.get('/class/:classId', auth, authorize(['admin','super-admin','teacher']), ttCtrl.getByClass);

// Save timetable (create or update)
router.post('/', auth, authorize(['admin','super-admin']), ttCtrl.saveTimetable);

module.exports = router;
