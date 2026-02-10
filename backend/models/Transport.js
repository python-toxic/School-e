import mongoose from "mongoose";

const transportSchema = new mongoose.Schema(
  {
    busNumber: {
      type: String,
      required: true,
      unique: true,
    },
    vehicleNumber: {
      type: String,
      required: true,
    },
    routeName: {
      type: String,
      required: true,
    },
    driverName: {
      type: String,
      required: true,
    },
    driverPhone: {
      type: String,
      required: true,
    },
    conductorName: {
      type: String,
      required: true,
    },
    routeStarts: {
      type: String, // Start Point
      required: true,
    },
    routeEnds: {
      type: String, // End Point
      required: true,
    },
    stops: {
      type: [String], // Array of stop names
      default: [],
    },
  },
  { timestamps: true }
);

export default mongoose.model("Transport", transportSchema);
