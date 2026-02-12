import Mark from "../models/Mark.js";
import Student from "../models/Students.js";
import Exam from "../models/Exam.js";

// @desc    Get all marks for the logged-in student
// @route   GET /api/marks/student
export const getMyMarks = async (req, res) => {
  try {
    const student = await Student.findOne({ user: req.user._id });
    if (!student) {
      return res.status(404).json({ message: "Student profile not found" });
    }

    const marks = await Mark.find({ student: student._id })
        .populate("exam", "name type")
        .sort({ createdAt: -1 });

    res.json(marks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add marks (Teacher/Admin)
// @route   POST /api/marks
export const addMark = async (req, res) => {
    try {
        const { examId, studentId, subject, marksObtained, totalMarks, remarks } = req.body;

        // Validation for exam and student existence...

        const mark = await Mark.create({
            exam: examId,
            student: studentId,
            subject,
            marksObtained,
            totalMarks,
            remarks
        });
        
        res.status(201).json(mark);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
