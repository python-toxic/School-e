import mongoose from "mongoose";

const noticeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
    type: {
        type: String,
        enum: ["announcement", "event", "holiday", "emergency"],
        default: "announcement"
    },
    audience: {
      type: String,
      enum: ["all", "students", "teachers", "parents", "staff"],
      default: "all",
    },
    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    date: {
        type: Date,
        default: Date.now
    }
  },
  { timestamps: true }
);

export default mongoose.model("Notice", noticeSchema);
