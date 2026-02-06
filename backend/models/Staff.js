import mongoose from "mongoose";

const staffSchema = new mongoose.Schema(
  {
    employeeId: {
      type: String,
      required: true,
      unique: true,
    },

    name: {
      type: String,
      required: true,
    },

    role: {
      type: String, // clerk, driver, helper, sweeper
      required: true,
    },

    department: {
      type: String,
    },

    phone: {
      type: String,
      required: true,
    },

    assignedDuty: {
      type: String,
    },

    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Staff", staffSchema);
