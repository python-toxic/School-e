const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const admin = require('../controllers/adminController');

// All admin routes require authenticated admin user
router.use(auth, authorize('admin'));

router.get('/users', admin.listUsers);
router.get('/users/:id', admin.getUser);
router.post('/users', admin.createUser);
router.patch('/users/:id', admin.updateUser);
router.delete('/users/:id', admin.deleteUser);

router.get('/stats', admin.stats);

module.exports = router;
