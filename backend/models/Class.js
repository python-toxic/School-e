import mongoose from "mongoose";

const classSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true, // e.g., "Class 10"
    },
    section: {
      type: String,
      required: true, // e.g., "A"
    },
    classTeacher: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Teacher",
    },
    // Optional: List of students in this class for quick access, 
    // though usually queried via Student model
    students: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Student",
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model("Class", classSchema);
