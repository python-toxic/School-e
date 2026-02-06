import mongoose from "mongoose";

const feeSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },
    title: {
        type: String, // e.g., "Term 1 Tuition Fee"
        required: true
    },
    amount: {
      type: Number,
      required: true,
    },
    dueDate: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "paid", "overdue", "partial"],
      default: "pending",
    },
    paymentDate: {
      type: Date,
    },
    paymentMode: {
      type: String,
      enum: ["cash", "online", "check", "bank_transfer"],
    },
    transactionId: {
      type: String,
    },
    remarks: String
  },
  { timestamps: true }
);

export default mongoose.model("Fee", feeSchema);
