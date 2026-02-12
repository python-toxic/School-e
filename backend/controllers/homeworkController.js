import Homework from "../models/Homework.js";
import HomeworkSubmission from "../models/HomeworkSubmission.js";
import Student from "../models/Students.js";

// @desc    Get Homework for logged-in Student
// @route   GET /api/homework/student
export const getHomeworkForStudent = async (req, res) => {
  try {
    const student = await Student.findOne({ user: req.user._id });
    if (!student) {
      return res.status(404).json({ message: "Student profile not found" });
    }

    // 1. Get all homework for student's class/section
    const homeworkList = await Homework.find({
      class: student.class,
      section: student.section,
    }).sort({ dueDate: 1, createdAt: -1 });

    // 2. Get student's submissions
    const submissions = await HomeworkSubmission.find({
      student: student._id,
      homework: { $in: homeworkList.map(h => h._id) }
    });

    // 3. Merge status
    const result = homeworkList.map(hw => {
      const submission = submissions.find(s => s.homework.toString() === hw._id.toString());
      return {
        ...hw.toObject(),
        status: submission ? submission.status : "Pending",
        submittedAt: submission ? submission.submitDate : null
      };
    });

    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Mark homework as complete (submit)
// @route   POST /api/homework/:id/complete
export const markHomeworkComplete = async (req, res) => {
  try {
    const { homeworkId } = req.params;
    const student = await Student.findOne({ user: req.user._id });

    if (!student) return res.status(404).json({ message: "Student not found" });

    // Check if homework exists
    const homework = await Homework.findById(homeworkId);
    if (!homework) return res.status(404).json({ message: "Homework not found" });

    // Create or Update submission
    const submission = await HomeworkSubmission.findOneAndUpdate(
      { homework: homeworkId, student: student._id },
      { 
        status: "Submitted",
        submitDate: new Date()
      },
      { upsert: true, new: true }
    );

    res.json(submission);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create Homework (Teacher)
// @route   POST /api/homework
export const createHomework = async (req, res) => {
    try {
        // Basic implementation for testing or future teacher usage
        const { class: className, section, subject, title, description, dueDate } = req.body;
        
        // Validation...

        const homework = await Homework.create({
            class: className,
            section,
            subject,
            title,
            description,
            dueDate,
            // teacher: req.user._id // Assuming teacher is logged in
        });

        res.status(201).json(homework);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
