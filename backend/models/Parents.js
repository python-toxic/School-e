import mongoose from "mongoose";

const parentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    fatherName: {
      type: String,
    },

    motherName: {
      type: String,
    },

    phone: {
      type: String,
      required: true,
    },

    email: {
      type: String,
    },

    students: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Student",
      },
    ],

    address: {
      type: String,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Parent", parentSchema);
