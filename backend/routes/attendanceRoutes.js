import express from "express";
import { getAttendanceByClass, getAttendanceByStudent, getStudentSelfAttendance } from "../controllers/attendanceController.js";
import { protect, admin } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/my-attendance", protect, getStudentSelfAttendance);
router.get("/class/:classId/section/:sectionId", getAttendanceByClass);
router.get("/student/:studentId", getAttendanceByStudent);

export default router;
