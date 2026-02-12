import Student from "../models/Students.js";
import Parent from "../models/Parents.js";
import User from "../models/User.js";
import Fee from "../models/Fee.js";

// ... getAllStudents, getStudentById ...

export const getAllStudents = async (req, res) => {
  try {
    const students = await Student.find().populate("user", "role isActive");
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id)
      .populate("user", "role isActive")
      .populate("parent", "name phone");

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.json(student);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const createStudent = async (req, res) => {
  const {
    user, 
    studentId,
    name,
    admissionNumber,
    class: className,
    section,
    rollNumber,
    phone,
    gender,
    address,
    // Parent Info from Metadata
    parentName,
    parentPhone
  } = req.body;

  try {
    let parentId = req.body.parent; // Use passed ID if any

    // Auto-Link/Create Parent Profile if phone provided
    if (parentPhone && !parentId) {
        // 1. Check if Parent Profile exists
        let parentProfile = await Parent.findOne({ phone: parentPhone });
        
        if (!parentProfile) {
            // 2. Profile doesn't exist, find the User (created by frontend or previous)
            const parentUser = await User.findOne({ identifier: parentPhone });
            
            if (parentUser) {
                // 3. Create Parent Profile
                parentProfile = await Parent.create({
                    user: parentUser._id,
                    name: parentName || "Parent", // Add Name to Parent Model if schema supports, else just store what we can
                    phone: parentPhone,
                    address: address, // Reuse address
                    email: "" // Optional
                });
            }
        }
        
        if (parentProfile) {
            parentId = parentProfile._id;
        }
    }

    const newStudent = await Student.create({
      user,
      studentId,
      name,
      admissionNumber,
      class: className,
      section,
      rollNumber,
      phone,
      gender,
      address,
      parent: parentId, // Linked Parent
    });

    if (parentId) {
        await Parent.findByIdAndUpdate(parentId, {
            $push: { students: newStudent._id }
        });
    }

    // Auto-assign Fee based on Class works
    const FEE_STRUCTURE = {
        "1": 15000, "2": 15000, "3": 15000, "4": 15000, "5": 15000,
        "6": 20000, "7": 20000, "8": 20000,
        "9": 25000, "10": 30000,
        "11": 35000, "12": 35000
    };

    const feeAmount = FEE_STRUCTURE[className] || 25000; // Default to 25000 if not found

    await Fee.create({
        student: newStudent._id,
        title: `Annual Fee - Class ${className}`,
        amount: feeAmount,
        dueDate: new Date(new Date().getFullYear(), 3, 31), // Due by April 31st (approx) or adjusted date
        status: "pending"
    });

    res.status(201).json(newStudent);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const getStudentsByClass = async (req, res) => {
  const { class: className, section } = req.params;
  try {
    // 1. Fetch students
    const students = await Student.find({ class: className, section })
      .populate("user", "isActive");

    // 2. Sort by Name alphabetically (Case-insensitive)
    students.sort((a, b) => {
        const nameA = a.name ? a.name.toLowerCase() : "";
        const nameB = b.name ? b.name.toLowerCase() : "";
        return nameA.localeCompare(nameB);
    });

    // 3. Assign Roll Numbers dynamically (1 to N) for display 
    //    (Note: This doesn't update the DB, just the response grid)
    const studentsWithRoll = students.map((student, index) => ({
        ...student.toObject(),
        rollNumber: index + 1
    }));

    res.json(studentsWithRoll);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
