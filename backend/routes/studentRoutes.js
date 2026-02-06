import express from "express";
import {
  getAllStudents,
  getStudentById,
  createStudent,
  getStudentsByClass,
} from "../controllers/studentController.js";
import { protect, admin } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/", protect, admin, getAllStudents);
router.get("/:id", protect, getStudentById);
router.post("/", protect, admin, createStudent);
router.get("/class/:class/section/:section", protect, getStudentsByClass);

export default router;
