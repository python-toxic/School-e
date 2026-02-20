const Timetable = require('../models/Timetable');
const ClassModel = require('../models/Class');
const Employee = require('../models/Employee');

exports.getByClass = async (req, res) => {
  try {
    const classId = req.params.classId;
    const tt = await Timetable.findOne({ class: classId }).populate({ path: 'entries.periods.teacher', select: 'name employeeId' }).lean();
    if (!tt) {
      // disable caching for consistency
      res.set('Cache-Control', 'no-store');
      return res.json([]);
    }

    // Ensure response is always returned (avoid 304 conditional responses)
    res.set('Cache-Control', 'no-store');
    res.set('ETag', Date.now().toString());
    // Convert entries to frontend expected format: [{ day, periods: [...] }]
    res.status(200).json(tt.entries);
  } catch (err) {
    console.error('getByClass error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.saveTimetable = async (req, res) => {
  try {
    const { classId, timetableData } = req.body;
    if (!classId || !timetableData) return res.status(400).json({ message: 'classId and timetableData required' });

    // Normalize timetableData into entries array: [{ day, periods: [{periodNumber, subject, teacher}] }]
    const entries = Object.keys(timetableData).map(day => ({ day, periods: timetableData[day].map(p => ({ periodNumber: p.periodNumber, subject: p.subject, teacher: p.teacher || null })) }));

    const existing = await Timetable.findOne({ class: classId });
    if (existing) {
      existing.entries = entries;
      existing.createdBy = req.userId;
      await existing.save();
      return res.status(200).json({ message: 'updated' });
    }

    await Timetable.create({ class: classId, entries, createdBy: req.userId });
    res.status(201).json({ message: 'created' });
  } catch (err) {
    console.error('saveTimetable error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};
