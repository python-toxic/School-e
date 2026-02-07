
import mongoose from "mongoose";
import dotenv from "dotenv";
import Student from "./models/Students.js";

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("Connected to DB");
    const students = await Student.find({}, 'name rollNumber class section');
    console.log("Students:", JSON.stringify(students, null, 2));
    process.exit();
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
