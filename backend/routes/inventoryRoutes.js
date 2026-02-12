import express from "express";
import {
  addInventoryItem,
  getInventoryItems,
  updateInventoryItem,
  deleteInventoryItem,
} from "../controllers/inventoryController.js";

const router = express.Router();

router.post("/add", addInventoryItem);
router.get("/all", getInventoryItems);
router.put("/update/:id", updateInventoryItem);
router.delete("/delete/:id", deleteInventoryItem);

export default router;
