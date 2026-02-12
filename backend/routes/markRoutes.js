import express from "express";
import { getMyMarks, addMark } from "../controllers/markController.js";
import { protect, admin } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/student", protect, getMyMarks);
router.post("/", protect, addMark); // Teacher/Admin

export default router;
