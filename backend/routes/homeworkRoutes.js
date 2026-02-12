import express from "express";
import { 
    getHomeworkForStudent, 
    markHomeworkComplete,
    createHomework, // For teachers later
} from "../controllers/homeworkController.js";
import { protect, admin } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/student", protect, getHomeworkForStudent);
router.post("/:homeworkId/complete", protect, markHomeworkComplete);

// Teacher routes (placeholder capability)
router.post("/", protect, createHomework);

export default router;
