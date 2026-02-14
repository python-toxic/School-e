const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');

// Example protected route only for admin users
router.get('/admin', auth, authorize('admin'), (req, res) => {
  res.json({ message: 'Hello admin', userId: req.userId, role: req.userRole });
});

// Example protected route for multiple roles
router.get('/dashboard', auth, authorize(['admin', 'teacher', 'student']), (req, res) => {
  res.json({ message: 'Dashboard data', role: req.userRole });
});

module.exports = router;
