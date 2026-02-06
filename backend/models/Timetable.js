import mongoose from "mongoose";

const timetableSchema = new mongoose.Schema(
  {
    class: {
      type: String,
      required: true,
    },
    section: {
      type: String,
      required: true,
    },
    day: {
      type: String,
      enum: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      required: true,
    },
    periods: [
      {
        periodNumber: Number,
        startTime: String, // e.g., "09:00"
        endTime: String,   // e.g., "09:45"
        subject: String,
        teacher: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Teacher"
        }
      }
    ]
  },
  { timestamps: true }
);

// Unique constraint to avoid duplicates for same class/section/day
timetableSchema.index({ class: 1, section: 1, day: 1 }, { unique: true });

export default mongoose.model("Timetable", timetableSchema);
