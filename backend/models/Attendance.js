import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },
    // Capturing status for a specific date
    date: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: ["present", "absent", "late", "half-day", "holiday"],
      required: true,
    },
    class: {
        type: String, 
        required: true 
    },
    section: {
        type: String,
        required: true
    },
    remarks: {
      type: String,
    },
  },
  { timestamps: true }
);
// Compound index to ensure one attendance record per student per day
attendanceSchema.index({ student: 1, date: 1 }, { unique: true });

export default mongoose.model("Attendance", attendanceSchema);
