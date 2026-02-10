import mongoose from "mongoose";

const roomSchema = new mongoose.Schema({
  roomNumber: { type: String, required: true },
  capacity: { type: Number, required: true },
  occupied: { type: Number, default: 0 },
});

const hostelSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
    type: {
      type: String,
      enum: ["Boys", "Girls"],
      required: true,
    },
    wardenName: {
      type: String,
      required: true,
    },
    wardenPhone: {
      type: String,
      required: true,
    },
    rooms: [roomSchema],
  },
  { timestamps: true }
);

export default mongoose.model("Hostel", hostelSchema);
