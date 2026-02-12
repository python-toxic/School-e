import express from "express";
import {
  getClassTimetable,
  getStudentTimetable,
  saveTimetable,
} from "../controllers/timetableController.js";
import { protect, admin } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Get student's own timetable
router.get("/student", protect, getStudentTimetable);

// Get timetable by Class ID (which implies class name & section)
router.get("/class/:classId", protect, getClassTimetable);

// Save timetable (requires body: { classId, timetable })
router.post("/", protect, admin, saveTimetable);

export default router;
