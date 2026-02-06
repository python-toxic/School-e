import mongoose from "mongoose";

const markSchema = new mongoose.Schema(
  {
    exam: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Exam",
      required: true,
    },
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },
    subject: {
      type: String, // Storing name for now, or could use Ref to Subject
      required: true,
    },
    marksObtained: {
      type: Number,
      required: true,
    },
    totalMarks: {
      type: Number,
      required: true,
      default: 100,
    },
    grade: {
        type: String,
    },
    remarks: {
      type: String,
    },
  },
  { timestamps: true }
);

// Compound index just in case
markSchema.index({ exam: 1, student: 1, subject: 1 }, { unique: true });

export default mongoose.model("Mark", markSchema);
