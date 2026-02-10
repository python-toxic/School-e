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
        enum: ["announcement", "event", "holiday", "emergency", "homework", "exam"],
        default: "announcement"
    },
    audience: {
      type: String,
      enum: ["all", "students", "teachers", "parents", "staff"],
      default: "all",
    },
    targetClass: {
        type: String, // Can be ObjectId if you have a Class model, but String for now to match form
        required: false
    },
    targetSection: {
        type: String,
        required: false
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
