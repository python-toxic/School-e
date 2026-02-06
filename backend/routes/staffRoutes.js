import express from "express";
import { getAllStaff, createStaff } from "../controllers/staffController.js";
import { protect, admin } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/", protect, admin, getAllStaff);
router.post("/", protect, admin, createStaff);

export default router;
