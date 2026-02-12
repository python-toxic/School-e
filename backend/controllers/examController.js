import ExamSchedule from "../models/ExamSchedule.js";
import Student from "../models/Students.js";

// ... existing code ...

// @desc    Get exam schedule for logged-in student
// @route   GET /api/exams/my-schedule
export const getMyExamSchedule = async (req, res) => {
    try {
        const student = await Student.findOne({ user: req.user._id });
        if (!student) {
            return res.status(404).json({ message: "Student profile not found" });
        }

        const exams = await ExamSchedule.find({ 
            class: student.class, 
            section: student.section,
            date: { $gte: new Date() } // Optional: only future exams? Or all. Let's show all for now or upcoming.
        }).sort({ date: 1 });

        res.json(exams);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get exam schedule for a specific class and section
export const getExamSchedule = async (req, res) => {
    try {
        const { classId, sectionId } = req.params;
        const exams = await ExamSchedule.find({ class: classId, section: sectionId }).sort({ date: 1 });
        res.status(200).json(exams);
    } catch (error) {
        res.status(500).json({ message: "Error fetching exam schedule", error: error.message });
    }
};

// Add a new exam to the schedule
export const addExam = async (req, res) => {
    try {
        const { class: className, section, subject, date, startTime, endTime } = req.body;

        const newExam = new ExamSchedule({
            class: className,
            section,
            subject,
            date,
            startTime,
            endTime
        });

        await newExam.save();
        res.status(201).json(newExam);
    } catch (error) {
        res.status(500).json({ message: "Error adding exam", error: error.message });
    }
};

// Delete an exam (Optional, but good to have)
export const deleteExam = async (req, res) => {
    try {
        await ExamSchedule.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Exam deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting exam", error: error.message });
    }
};
