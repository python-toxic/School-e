import express from "express";
import {
  getBooks,
  createBook,
  updateBook,
  deleteBook,
} from "../controllers/libraryController.js";
import { protect, admin } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.route("/books").get(protect, getBooks).post(protect, admin, createBook);
router
  .route("/books/:id")
  .put(protect, admin, updateBook)
  .delete(protect, admin, deleteBook);

export default router;
