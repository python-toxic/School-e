import mongoose from "mongoose";

const teacherSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    employeeId: {
      type: String,
      required: true,
      unique: true,
    },

    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
    },

    department: {
      type: String,
    },

    designation: {
      type: String,
    },

    subjects: [
      {
        type: String,
      },
    ],

    phone: {
      type: String,
      required: true,
    },

    qualification: {
      type: String,
    },

    dateOfJoining: {
      type: Date,
    },

    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Teacher", teacherSchema);
