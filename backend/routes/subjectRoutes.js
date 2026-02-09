import express from "express";
import { getSubjectsByClass, createSubject, seedSubjects } from "../controllers/subjectController.js";
import { protect, admin } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/class/:className", protect, getSubjectsByClass);
router.post("/add", protect, admin, createSubject);
router.post("/seed", protect, admin, seedSubjects); // Helper to quick-start

export default router;
