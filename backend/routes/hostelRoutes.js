import express from "express";
import {
  getHostels,
  createHostel,
  updateHostel,
  deleteHostel,
  addRoom,
  updateRoom,
  getMyHostel,
  raiseComplaint,
  getMyComplaints
} from "../controllers/hostelController.js";
import { protect, admin } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/my-hostel", protect, getMyHostel);
router.route("/complaints").get(protect, getMyComplaints).post(protect, raiseComplaint);

router.route("/").get(protect, getHostels).post(protect, admin, createHostel);
router
  .route("/:id")
  .put(protect, admin, updateHostel)
  .delete(protect, admin, deleteHostel);

router.route("/:id/rooms").post(protect, admin, addRoom);
router.route("/:hostelId/rooms/:roomId").put(protect, admin, updateRoom);

export default router;
