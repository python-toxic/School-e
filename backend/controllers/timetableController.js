import Timetable from "../models/Timetable.js";
import Class from "../models/Class.js";

import Student from "../models/Students.js";

// @desc    Get timetable for a specific class (by ID)
// @route   GET /api/timetable/class/:classId
export const getClassTimetable = async (req, res) => {
  try {
    const { classId } = req.params;

    // Resolve Class ID to Class Name & Section
    const cls = await Class.findById(classId);
    if (!cls) {
      return res.status(404).json({ message: "Class not found" });
    }

    // Find all timetable entries (days) for this class
    const timetable = await Timetable.find({
      class: cls.name,
      section: cls.section,
    }).sort({ day: 1 }); // Sorting by day string might define order, but ideally check day enum order?
    // "Monday", "Tuesday" etc. String sort puts F (Friday) before M (Monday).
    
    // Sort properly
    const daysOrder = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
    timetable.sort((a, b) => daysOrder.indexOf(a.day) - daysOrder.indexOf(b.day));

    res.json(timetable);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get logged-in student's timetable
// @route   GET /api/timetable/student
export const getStudentTimetable = async (req, res) => {
    try {
        const student = await Student.findOne({ user: req.user._id });
        if (!student) {
            return res.status(404).json({ message: "Student profile not found" });
        }

        const timetable = await Timetable.find({
            class: student.class,
            section: student.section
        }).populate("periods.teacher", "name"); // Populate teacher details

        const daysOrder = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
        timetable.sort((a, b) => daysOrder.indexOf(a.day) - daysOrder.indexOf(b.day));

        res.json(timetable);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create or Update Timetable for a class
// @route   POST /api/timetable
export const saveTimetable = async (req, res) => {
  try {
    const { classId, timetableData } = req.body; 
    // timetableData is expected to be an object: { "Monday": [periods...], "Tuesday": ... }
    
    const cls = await Class.findById(classId);
    if (!cls) {
        return res.status(404).json({ message: "Class not found" });
    }

    const promises = Object.keys(timetableData).map(async (day) => {
      // Array of period objects
      const periods = timetableData[day].map(p => ({
          ...p,
          teacher: p.teacher && p.teacher !== "" ? p.teacher : null 
          // If teacher is empty string, set to null so Mongoose doesn't try to cast "" to ObjectId
      }));
      
      // Update or Insert
      return Timetable.findOneAndUpdate(
        { class: cls.name, section: cls.section, day },
        { 
          class: cls.name, 
          section: cls.section, 
          day, 
          periods 
        },
        { upsert: true, new: true, runValidators: true }
      );
    });

    await Promise.all(promises);
    res.status(200).json({ message: "Timetable saved successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
