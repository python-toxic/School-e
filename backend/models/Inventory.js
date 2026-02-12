import mongoose from "mongoose";

const inventorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
    enum: ["stationery", "uniform", "shoes", "class-kit", "sports", "lab", "other"],
    default: "other",
  },
  quantity: {
    type: Number,
    required: true,
    default: 0,
  },
  minQuantity: {
    type: Number,
    required: true,
    default: 0,
  },
  description: {
    type: String,
  },
}, { timestamps: true });

export default mongoose.model("Inventory", inventorySchema);
