import express from "express";
import {
  getClassFeeStatus,
  getStudentFees,
  getMyFees,
  addFee,
  updateFeeStatus,
} from "../controllers/feeController.js";
import { protect, admin } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Get aggregated fee status for all students in a class
router.get("/class/:classId/section/:sectionId", protect, admin, getClassFeeStatus);

// Get fees for logged-in student
router.get("/my-fees", protect, getMyFees);

// Get detailed fees for a specific student
router.get("/student/:studentId", protect, getStudentFees);

// Add a new fee entry
router.post("/", protect, admin, addFee);

// Update fee status (e.g., mark as paid)
router.put("/:id", protect, admin, updateFeeStatus);

export default router;
