import express from "express";
import { getExamSchedule, addExam, deleteExam, getMyExamSchedule } from "../controllers/examController.js";
import { protect, admin } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/my-schedule", protect, getMyExamSchedule);
router.get("/class/:classId/section/:sectionId", protect, getExamSchedule);
router.post("/add", protect, admin, addExam);
router.delete("/:id", protect, admin, deleteExam);

export default router;
