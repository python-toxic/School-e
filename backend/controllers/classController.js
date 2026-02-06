import Class from "../models/Class.js";
import Teacher from "../models/Teachers.js";

// Get All Classes with Teacher populated
export const getAllClasses = async (req, res) => {
  try {
    const classes = await Class.find()
      .populate({
        path: "classTeacher",
        select: "name phone email employeeId"
      })
      .sort({ name: 1, section: 1 });
    res.json(classes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Create New Class
export const createClass = async (req, res) => {
  const { name, section, classTeacher } = req.body;
  try {
    // Check if class already exists
    const existing = await Class.findOne({ name, section });
    if (existing) {
      return res.status(400).json({ message: "Class/Section already exists" });
    }

    const newClass = await Class.create({
      name,
      section,
      classTeacher // Optional ObjectId
    });

    res.status(201).json(newClass);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Assign/Update Class Teacher
export const assignClassTeacher = async (req, res) => {
  const { id } = req.params; // Class ID
  const { teacherId } = req.body; // Teacher ObjectId or null to remove

  try {
    const updatedClass = await Class.findByIdAndUpdate(
      id,
      { classTeacher: teacherId },
      { new: true }
    ).populate("classTeacher", "name");

    if (!updatedClass) {
      return res.status(404).json({ message: "Class not found" });
    }

    res.json(updatedClass);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
