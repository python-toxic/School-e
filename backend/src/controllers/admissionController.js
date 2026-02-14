const path = require('path');
const fs = require('fs');
const Student = require('../models/Student');
const Joi = require('joi');

const studentSchema = Joi.object({
  externalId: Joi.string().optional(),
  firstName: Joi.string().required(),
  lastName: Joi.string().optional().allow(''),
  dob: Joi.date().optional(),
  gender: Joi.string().valid('male','female','other').optional(),
  phone: Joi.string().optional().allow(''),
  email: Joi.string().email().optional().allow(''),
  guardian: Joi.object({ name: Joi.string().optional().allow(''), phone: Joi.string().optional().allow(''), relation: Joi.string().optional().allow('') }).optional(),
  address: Joi.string().optional().allow(''),
  admissionDate: Joi.date().optional(),
  class: Joi.string().optional().allow(''),
  section: Joi.string().optional().allow(''),
  status: Joi.string().valid('active','inactive','pending').optional()
});

// POST /api/admissions
exports.createStudent = async (req, res) => {
  try {
    const payload = req.body || {};
    const { error } = studentSchema.validate(payload);
    if (error) return res.status(400).json({ message: error.message });

    const studentData = { ...payload };

    // attach uploaded files metadata
    if (req.files && req.files.length) {
      studentData.documents = req.files.map(f => ({ filename: f.originalname, path: f.path.replace(/\\/g,'/'), mimetype: f.mimetype, size: f.size }));
    }

    const student = new Student(studentData);
    await student.save();
    return res.status(201).json({ message: 'Student created', student });
  } catch (err) {
    if (err.code === 11000) return res.status(409).json({ message: 'Duplicate externalId or unique field' });
    return res.status(500).json({ message: err.message });
  }
};

// GET /api/admissions
exports.listStudents = async (req, res) => {
  try {
    const q = {};
    if (req.query.class) q.class = req.query.class;
    if (req.query.status) q.status = req.query.status;
    const students = await Student.find(q).limit(100).sort({ createdAt: -1 });
    return res.json({ students });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// GET /api/admissions/:id
exports.getStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    return res.json({ student });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// PUT /api/admissions/:id
exports.updateStudent = async (req, res) => {
  try {
    const payload = req.body || {};
    const { error } = studentSchema.validate(payload);
    if (error) return res.status(400).json({ message: error.message });

    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });

    Object.assign(student, payload);

    if (req.files && req.files.length) {
      const filesMeta = req.files.map(f => ({ filename: f.originalname, path: f.path.replace(/\\/g,'/'), mimetype: f.mimetype, size: f.size }));
      student.documents = (student.documents || []).concat(filesMeta);
    }

    await student.save();
    return res.json({ message: 'Student updated', student });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// DELETE /api/admissions/:id
exports.deleteStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });

    // remove uploaded files from disk
    if (student.documents && student.documents.length) {
      student.documents.forEach(doc => {
        try {
          const p = path.resolve(doc.path);
          if (fs.existsSync(p)) fs.unlinkSync(p);
        } catch (e) {
          // ignore
        }
      });
    }

    await student.remove();
    return res.json({ message: 'Student deleted' });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
