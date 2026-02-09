import ExamSchedule from "../models/ExamSchedule.js";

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
        const { class: className, section, subject, date, startTime, duration } = req.body;

        const newExam = new ExamSchedule({
            class: className,
            section,
            subject,
            date,
            startTime,
            duration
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
