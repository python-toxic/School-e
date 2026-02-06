import mongoose from "mongoose";

const subjectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    code: {
      type: String,
      unique: true,
    },
    description: {
      type: String,
    },
    // Optional: Reference to department or teachers teaching this subject
    department: {
        type: String,
    }
  },
  { timestamps: true }
);

export default mongoose.model("Subject", subjectSchema);
