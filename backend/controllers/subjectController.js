import Subject from "../models/Subject.js";

// Get subjects by class (e.g., "9", "10")
export const getSubjectsByClass = async (req, res) => {
    try {
        const { className } = req.params;
        
        // Find subjects that include the given class in their classes array
        const subjects = await Subject.find({ classes: className });
        
        // Fallback: If no subjects found, return commonly used ones for demo purposes
        // In production, you'd manage subjects via a CRUD interface
        if (subjects.length === 0) {
           return res.json([
               { _id: "temp1", name: "Mathematics" },
               { _id: "temp2", name: "Science" },
               { _id: "temp3", name: "English" },
               { _id: "temp4", name: "Social Studies" },
               { _id: "temp5", name: "Hindi" },
               { _id: "temp6", name: "Computer Applications" }
           ]); 
        }

        res.json(subjects);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create a subject
export const createSubject = async (req, res) => {
    try {
        const { name, code, type, classes } = req.body;
        const subject = new Subject({ name, code, type, classes });
        await subject.save();
        res.status(201).json(subject);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Seed default subjects if empty (helper) or just a one-time setup
export const seedSubjects = async (req, res) => {
    try {
       const count = await Subject.countDocuments();
       if (count === 0) {
           const defaults = [
               { name: "Mathematics", code: "MATH", classes: ["9", "10"] },
               { name: "Science", code: "SCI", classes: ["9", "10"] },
               { name: "English", code: "ENG", classes: ["9", "10"] },
               { name: "Social Studies", code: "SST", classes: ["9", "10"] },
               { name: "Hindi", code: "HIN", classes: ["9", "10"] },
               { name: "Computer Applications", code: "CA", classes: ["9", "10"] },
               { name: "Physics", code: "PHY", classes: ["11", "12"] },
               { name: "Chemistry", code: "CHEM", classes: ["11", "12"] },
           ];
           await Subject.insertMany(defaults);
           return res.json({ message: "Seeded subjects" });
       } 
       res.json({ message: "Subjects already exist" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}
