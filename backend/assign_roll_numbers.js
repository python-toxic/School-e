
import mongoose from "mongoose";
import dotenv from "dotenv";
import Student from "./models/Students.js";

dotenv.config();

const run = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to DB");
        
        const students = await Student.find({});
        
        // Group by class & section
        const groups = {};
        students.forEach(s => {
            const key = `${s.class}-${s.section}`;
            if (!groups[key]) groups[key] = [];
            groups[key].push(s);
        });
        
        for (const key in groups) {
            const group = groups[key];
            // Sort by name or creation date to be deterministic?
            // Existing ones might have roll numbers?
            // Just assign sequential numbers starting from 1
            let nextRoll = 1;
            for (const s of group) {
                if (!s.rollNumber) {
                    s.rollNumber = nextRoll;
                    await s.save();
                    console.log(`Assigned Roll ${nextRoll} to ${s.name} (${key})`);
                } else {
                    nextRoll = Math.max(nextRoll, s.rollNumber) + 1; // Start after highest existing
                }
                nextRoll++;
            }
        }
        
    } catch (e) {
        console.error(e);
    } finally {
        await mongoose.disconnect();
    }
};

run();
