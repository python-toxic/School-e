const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const noticeCtrl = require('../controllers/noticeController');

router.get('/', auth, authorize(['admin','super-admin']), noticeCtrl.list);
router.post('/', auth, authorize(['admin','super-admin']), noticeCtrl.create);
router.delete('/:id', auth, authorize(['admin','super-admin']), noticeCtrl.delete);

module.exports = router;
