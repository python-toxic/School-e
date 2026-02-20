const Student = require('../models/Student');

// Create student from frontend payload
exports.createFromFrontend = async (req, res) => {
  try {
    const p = req.body || {};

    // Map frontend fields -> Student model
    const studentData = {
      studentId: p.studentId || p.admissionNumber || null,
      admissionNumber: p.admissionNumber || p.studentId || null,
      name: p.name || p.studentName || `${p.firstName || ''} ${p.lastName || ''}`.trim(),
      firstName: p.firstName || null,
      lastName: p.lastName || null,
      class: p.class || p.grade || null,
      section: p.section || null,
      phone: p.phone || p.parentPhone || null,
      gender: p.gender || null,
      address: p.address || null,
      guardian: {
        name: p.parentName || null,
        phone: p.parentPhone || null,
        relation: p.parentRelation || 'parent'
      },
      externalId: p.externalId || null,
      status: p.status || 'active'
    };

    // Try to create student, retry on duplicate key for studentId/admissionNumber
    const maxAttempts = 6;
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      try {
        const student = new Student(studentData);
        await student.save();
        return res.status(201).json(student);
      } catch (err) {
        // If duplicate key error, attempt to regenerate identifiers and retry
        if (err && err.code === 11000) {
          console.error('Student create duplicate key error:', err.keyValue || err.message || err);
          // If collision involves studentId or admissionNumber, regenerate both
          if (err.message && (err.message.includes('studentId') || err.message.includes('admissionNumber') || (err.keyValue && (err.keyValue.studentId || err.keyValue.admissionNumber)))) {
            // stronger unique id: year + timestamp + random
            const ts = Date.now().toString().slice(-6);
            const random = Math.floor(100 + Math.random() * 900);
            const newId = `STU${new Date().getFullYear()}${ts}${random}`;
            studentData.studentId = newId;
            studentData.admissionNumber = newId;
            // try again
            continue;
          }
        }
        // propagate other errors
        console.error('Student create error:', err);
        throw err;
      }
    }
    // If we get here, retries exhausted
    console.error('createFromFrontend: retries exhausted for studentData', { studentId: studentData.studentId, admissionNumber: studentData.admissionNumber });
    return res.status(409).json({ message: 'Duplicate studentId or admissionNumber' });
  } catch (err) {
    if (err.code === 11000) return res.status(409).json({ message: 'Duplicate studentId or admissionNumber' });
    return res.status(500).json({ message: err.message });
  }
};

// GET students by class & section
exports.listByClassSection = async (req, res) => {
  try {
    const cls = req.params.class;
    const section = req.params.section;
    const q = {};
    if (cls) q.class = cls;
    if (section) q.section = section;
    const students = await Student.find(q).sort({ createdAt: -1 });
    return res.json(students);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// List all students with pagination/search (admin)
exports.listAll = async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(100, parseInt(req.query.limit) || 50);
    const skip = (page - 1) * limit;
    const q = {};
    if (req.query.q) q.$text = { $search: req.query.q };
    const [students, total] = await Promise.all([
      Student.find(q).sort({ createdAt: -1 }).skip(skip).limit(limit),
      Student.countDocuments(q)
    ]);
    res.json({ data: students, meta: { total, page, limit } });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

exports.get = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const updates = req.body || {};
    const student = await Student.findByIdAndUpdate(req.params.id, updates, { new: true });
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
  } catch (err) {
    if (err.code === 11000) return res.status(409).json({ message: 'Duplicate field' });
    return res.status(500).json({ message: err.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const s = await Student.findByIdAndDelete(req.params.id);
    if (!s) return res.status(404).json({ message: 'Student not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
