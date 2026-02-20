const Fee = require('../models/Fee');
const User = require('../models/User');
const Student = require('../models/Student');

exports.getMyFees = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    // match student by externalId on user
    const student = await Student.findOne({ externalId: user.externalId });
    if (!student) return res.status(404).json({ message: 'Student record not found' });

    const fees = await Fee.find({ student: student._id }).sort({ dueDate: 1 });
    res.json(fees);
  } catch (err) {
    console.error('getMyFees error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getClassFees = async (req, res) => {
  try {
    const classId = req.params.class;
    const section = req.params.section;

    const students = await Student.find({ class: classId, section }).lean();

    const results = await Promise.all(students.map(async (student) => {
      const unpaid = await Fee.find({ student: student._id, status: { $ne: 'paid' } }).lean();
      const dueAmount = unpaid.reduce((s, f) => s + (f.amount || 0), 0);
      const hasOverdue = unpaid.some(f => f.dueDate && new Date(f.dueDate) < new Date());
      let feeStatus = 'No Fees';
      if (dueAmount === 0) feeStatus = 'Paid';
      else feeStatus = hasOverdue ? 'Overdue' : 'Pending';

      return {
        _id: student._id,
        rollNumber: student.rollNumber,
        name: student.name,
        studentId: student.studentId,
        dueAmount,
        feeStatus
      };
    }));

    res.json(results);
  } catch (err) {
    console.error('getClassFees error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};
