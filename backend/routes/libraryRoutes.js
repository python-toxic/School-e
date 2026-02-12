import express from "express";
import {
  getBooks,
  createBook,
  updateBook,
  deleteBook,
  getMyIssuedBooks,
  requestBook,
  getAllTransactions,
  updateTransactionStatus
} from "../controllers/libraryController.js";
import { protect, admin } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/my-books", protect, getMyIssuedBooks);
router.post("/request", protect, requestBook);

router.get("/transactions", protect, admin, getAllTransactions);
router.put("/transactions/:id", protect, admin, updateTransactionStatus);

router.route("/books").get(protect, getBooks).post(protect, admin, createBook);
router
  .route("/books/:id")
  .put(protect, admin, updateBook)
  .delete(protect, admin, deleteBook);

export default router;
