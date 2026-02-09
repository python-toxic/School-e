import express from "express";
import { getExamSchedule, addExam, deleteExam } from "../controllers/examController.js";
import { protect, admin } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Public route for students/teachers to view? Or protected? 
// For now, let's keep it protected or at least open for the app. 
// Applying 'protect' is safer.
router.get("/class/:classId/section/:sectionId", protect, getExamSchedule);
router.post("/add", protect, admin, addExam);
router.delete("/:id", protect, admin, deleteExam);

export default router;
