import mongoose from "mongoose";

const homeworkSubmissionSchema = new mongoose.Schema(
  {
    homework: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Homework",
      required: true,
    },
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },
    status: {
      type: String,
      enum: ["Pending", "Submitted", "Graded"],
      default: "Submitted",
    },
    submitDate: {
      type: Date,
      default: Date.now,
    },
    notes: String,
  },
  { timestamps: true }
);

// Prevent multiple submissions for same homework by same student (unless allowed)
homeworkSubmissionSchema.index({ homework: 1, student: 1 }, { unique: true });

export default mongoose.model("HomeworkSubmission", homeworkSubmissionSchema);
