import express from "express";
import { getAllTeachers, createTeacher } from "../controllers/teacherController.js";
import { protect, admin } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/", protect, admin, getAllTeachers);
router.post("/", protect, admin, createTeacher);

export default router;
