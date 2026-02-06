import express from "express";
import { getAllClasses, createClass, assignClassTeacher } from "../controllers/classController.js";
import { protect, admin } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/", protect, admin, getAllClasses);
router.post("/", protect, admin, createClass);
router.put("/:id/teacher", protect, admin, assignClassTeacher);

export default router;
