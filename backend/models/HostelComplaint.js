import mongoose from "mongoose";

const complaintSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },
    hostel: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hostel",
      required: true,
    },
    type: {
      type: String,
      required: true,
      enum: ["Water", "Electricity", "Cleanliness", "Food", "Other"],
    },
    description: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["Pending", "In Progress", "Resolved", "Rejected"],
      default: "Pending",
    },
    remarks: {
        type: String, // Warden remarks
    }
  },
  { timestamps: true }
);

export default mongoose.model("HostelComplaint", complaintSchema);
