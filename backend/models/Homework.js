import mongoose from "mongoose";

const homeworkSchema = new mongoose.Schema(
  {
    class: {
      type: String, // or Ref to Class
      required: true,
    },
    section: {
        type: String,
        required: true
    },
    subject: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    assignDate: {
      type: Date,
      default: Date.now,
    },
    dueDate: {
      type: Date,
      required: true,
    },
    teacher: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Teacher", // or User
    },
  },
  { timestamps: true }
);

export default mongoose.model("Homework", homeworkSchema);
