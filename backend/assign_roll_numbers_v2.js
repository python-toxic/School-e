
import mongoose from "mongoose";
import dotenv from "dotenv";
import Student from "./models/Students.js";

dotenv.config();

const run = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to DB");
        
        const students = await Student.find({}, 'class section _id name rollNumber');
        
        const groups = {};
        for(const s of students) {
            const key = `${s.class}-${s.section}`;
            if (!groups[key]) groups[key] = [];
            groups[key].push(s);
        }
        
        for (const key in groups) {
            const group = groups[key];
            // Sort by roll number if exists, else by name
            group.sort((a, b) => {
                if (a.rollNumber && b.rollNumber) return a.rollNumber - b.rollNumber;
                return 0; // Keep order
            });

            let currentRoll = 1;
            
            for (const s of group) {
                 // Check if any student already has this roll number
                 // Actually simpler: just re-assign roll numbers 1..N based on whatever order they are in to be clean?
                 // No, preserve existing if possible.
                 
                 // If student has roll number, use it as current max
                 if (s.rollNumber) {
                     currentRoll = s.rollNumber + 1;
                 } else {
                     // Assign currentRoll
                     // Check if this roll is already taken by someone else in the group?
                      while(group.some(st => st.rollNumber === currentRoll)) {
                         currentRoll++;
                      }
                      
                     await Student.updateOne({ _id: s._id }, { $set: { rollNumber: currentRoll } });
                     console.log(`Assigned Roll ${currentRoll} to ${s.name} (${key})`);
                     currentRoll++;
                 }
            }
        }
        
    } catch (e) {
        console.error(e);
    } finally {
        await mongoose.disconnect();
    }
};

run();
