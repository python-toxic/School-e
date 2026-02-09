import mongoose from "mongoose";

const examScheduleSchema = new mongoose.Schema(
  {
    class: {
      type: String,
      required: true,
    },
    section: {
      type: String,
      required: true,
    },
    subject: {
      type: String,
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    startTime: {
      type: String, // e.g., "10:00 AM"
      required: true,
    },
    duration: {
      type: String, // e.g., "2 Hours"
      required: true,
    },
    // Optional: Link to an 'Exam' parent if we implement exam terms later
    examTerm: {
        type: String,
        default: "General" 
    }
  },
  { timestamps: true }
);

export default mongoose.model("ExamSchedule", examScheduleSchema);
