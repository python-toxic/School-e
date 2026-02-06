import mongoose from "mongoose";

const staffSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      required: true,
      // e.g., "Driver", "Cleaner", "Accountant", "Receptionist"
    },

    employeeId: {
      type: String,
      unique: true,
    },

    phone: {
      type: String,
      required: true,
    },

    email: {
      type: String,
    },

    address: {
      type: String,
    },

    salary: {
      type: Number,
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

export default mongoose.model("Staff", staffSchema);
