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
    type: {
        type: String,
        enum: ["Theory", "Practical"],
        default: "Theory"
    },
    // Classes where this subject is applicable
    classes: [
        {
            type: String // We match by class name string "9", "10" for now as per other models
        }
    ]
  },
  { timestamps: true }
);

export default mongoose.model("Subject", subjectSchema);
