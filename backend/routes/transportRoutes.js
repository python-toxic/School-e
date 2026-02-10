import express from "express";
import {
  getTransports,
  createTransport,
  updateTransport,
  deleteTransport,
} from "../controllers/transportController.js";
import { protect, admin } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.route("/").get(protect, getTransports).post(protect, admin, createTransport);
router
  .route("/:id")
  .put(protect, admin, updateTransport)
  .delete(protect, admin, deleteTransport);

export default router;
