const express = require('express');
const router = express.Router();
const admission = require('../controllers/admissionController');
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// ensure uploads folder exists
const uploadDir = path.join(process.cwd(), 'uploads', 'students');
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const safe = file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_');
    cb(null, `${unique}-${safe}`);
  }
});

const upload = multer({ storage });

// Admin only endpoints
router.post('/', auth, authorize(['admin','super-admin']), upload.array('documents', 10), admission.createStudent);
router.get('/', auth, authorize(['admin','super-admin']), admission.listStudents);
router.get('/:id', auth, authorize(['admin','super-admin']), admission.getStudent);
router.put('/:id', auth, authorize(['admin','super-admin']), upload.array('documents', 10), admission.updateStudent);
router.delete('/:id', auth, authorize(['admin','super-admin']), admission.deleteStudent);

module.exports = router;
