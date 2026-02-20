const Employee = require('../models/Employee');

exports.listTeachers = async (req, res) => {
  try {
    // populate linked user so frontend can show login identifiers
    const teachers = await Employee.find({ type: 'teacher' }).populate({ path: 'user', select: 'name email externalId' }).sort({ createdAt: -1 });
    res.json(teachers);
  } catch (err) {
    console.error('listTeachers error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.createTeacher = async (req, res) => {
  try {
    const data = req.body;
    data.type = 'teacher';
    // ensure unique employeeId if not supplied
    if (!data.employeeId) data.employeeId = `TCH-${Date.now().toString().slice(-6)}`;
    const emp = await Employee.create(data);
    res.status(201).json(emp);
  } catch (err) {
    console.error('createTeacher error:', err);
    if (err && err.code === 11000) return res.status(409).json({ message: 'EmployeeId conflict' });
    res.status(500).json({ message: 'Server error' });
  }
};

// Reset password for a teacher (admin only). Generates a new password and returns it in response.
exports.resetTeacherPassword = async (req, res) => {
  try {
    const teacherId = req.params.id;
    const teacher = await Employee.findById(teacherId).populate('user');
    if (!teacher) return res.status(404).json({ message: 'Teacher not found' });
    if (!teacher.user) return res.status(400).json({ message: 'Teacher has no linked user account' });

    const crypto = require('crypto');
    const bcrypt = require('bcryptjs');
    const User = require('../models/User');

    const newPassword = crypto.randomBytes(4).toString('hex'); // 8 hex chars
    const hashed = await bcrypt.hash(newPassword, 10);

    await User.findByIdAndUpdate(teacher.user._id, { password: hashed });

    res.json({ employeeId: teacher.employeeId, password: newPassword });
  } catch (err) {
    console.error('resetTeacherPassword error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.listStaff = async (req, res) => {
  try {
    const staff = await Employee.find({ type: 'staff' }).sort({ createdAt: -1 });
    res.json(staff);
  } catch (err) {
    console.error('listStaff error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.createStaff = async (req, res) => {
  try {
    const data = req.body;
    data.type = 'staff';
    if (!data.employeeId) data.employeeId = `STF-${Date.now().toString().slice(-6)}`;
    const emp = await Employee.create(data);
    res.status(201).json(emp);
  } catch (err) {
    console.error('createStaff error:', err);
    if (err && err.code === 11000) return res.status(409).json({ message: 'EmployeeId conflict' });
    res.status(500).json({ message: 'Server error' });
  }
};
