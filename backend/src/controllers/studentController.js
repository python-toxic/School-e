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

    const student = new Student(studentData);
    await student.save();
    return res.status(201).json(student);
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
