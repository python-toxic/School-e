import express from "express";
import { getAttendanceByClass, getAttendanceByStudent } from "../controllers/attendanceController.js";

const router = express.Router();

router.get("/class/:classId/section/:sectionId", getAttendanceByClass);
router.get("/student/:studentId", getAttendanceByStudent);

export default router;
