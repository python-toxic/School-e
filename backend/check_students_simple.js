
import mongoose from "mongoose";
import dotenv from "dotenv";
import Student from "./models/Students.js";

dotenv.config();

const run = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to DB");
        
        const students = await Student.find({});
        console.log("Count:", students.length);
        
        students.forEach(s => {
            console.log(`Name: ${s.name}, Roll: ${s.rollNumber}`);
        });
        
    } catch (e) {
        console.error(e);
    } finally {
        await mongoose.disconnect();
    }
};

run();
