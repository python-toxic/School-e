import mongoose from "mongoose";

const examSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true, // e.g., "Annual Examination 2024"
    },
    type: {
        type: String,
        enum: ["mid-term", "final", "quiz", "test"],
        required: true
    },
    class: {
      type: String, // Target class, e.g. "10", or "All"
      required: true
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
    status: {
        type: String,
        enum: ["scheduled", "ongoing", "completed", "cancelled"],
        default: "scheduled"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Exam", examSchema);
