import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    studentId: {
      type: String,
      unique: true,
      required: true,
    },

    admissionNumber: {
      type: String,
      unique: true,
      sparse: true, // Allow multiple null values
    },

    class: {
      type: String,
      required: true,
    },

    section: {
      type: String,
      required: true,
    },

    rollNumber: {
      type: Number,
    },

    phone: {
      type: String,
      required: true,
    },

    dateOfBirth: {
      type: Date,
    },

    gender: {
      type: String,
      enum: ["male", "female", "other"],
    },

    address: {
      type: String,
    },

    parent: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Parent",
    },

    status: {
      type: String,
      enum: ["active", "inactive", "passed-out"],
      default: "active",
    },

    name: {
      type: String,
      required: true, 
    },
  },
  { timestamps: true }
);

export default mongoose.model("Student", studentSchema);
