const Class = require('../models/Class');
const Employee = require('../models/Employee');

exports.listClasses = async (req, res) => {
  try {
    const classes = await Class.find()
      .populate({
        path: 'classTeacher',
        select: 'name employeeId user',
        populate: { path: 'user', select: 'name' }
      })
      .sort({ name: 1 });
    // Ensure clients always receive fresh list (avoid 304 Not Modified caching issues in dev)
    res.set('Cache-Control', 'no-store');
    res.json(classes);
  } catch (err) {
    console.error('listClasses error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.createClass = async (req, res) => {
  try {
    const { name, section, feeStructure } = req.body;
    if (!name || !section) return res.status(400).json({ message: 'name and section required' });
    const existing = await Class.findOne({ name, section });
    if (existing) return res.status(409).json({ message: 'Class already exists' });
    const cls = await Class.create({ name, section, feeStructure: Array.isArray(feeStructure) ? feeStructure : [] });
    res.status(201).json(cls);
  } catch (err) {
    console.error('createClass error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.assignTeacher = async (req, res) => {
  try {
    const classId = req.params.id;
    const { teacherId } = req.body;
    if (!teacherId) return res.status(400).json({ message: 'teacherId required' });
    const teacher = await Employee.findById(teacherId);
    if (!teacher) return res.status(404).json({ message: 'Teacher not found' });
    const cls = await Class.findByIdAndUpdate(classId, { classTeacher: teacher._id }, { new: true }).populate({ path: 'classTeacher', select: 'name employeeId' });
    if (!cls) return res.status(404).json({ message: 'Class not found' });
    res.json(cls);
  } catch (err) {
    console.error('assignTeacher error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateFees = async (req, res) => {
  try {
    const classId = req.params.id;
    const { feeStructure } = req.body;
    if (!Array.isArray(feeStructure)) return res.status(400).json({ message: 'feeStructure must be an array' });
    // validate items
    for (const f of feeStructure) {
      if (typeof f.title !== 'string' || typeof f.amount !== 'number') {
        return res.status(400).json({ message: 'Each fee must have title (string) and amount (number)' });
      }
    }
    const cls = await Class.findByIdAndUpdate(classId, { feeStructure }, { new: true });
    if (!cls) return res.status(404).json({ message: 'Class not found' });
    res.json(cls);
  } catch (err) {
    console.error('updateFees error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};
