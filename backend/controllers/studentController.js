import Student from "../models/Students.js";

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
    name, // Added Name
    admissionNumber,
    class: className,
    section,
    rollNumber,
    phone,
    gender,
    address,
    parent, 
  } = req.body;

  try {
    const newStudent = await Student.create({
      user,
      studentId,
      name, // Save Name
      admissionNumber,
      class: className,
      section,
      rollNumber,
      phone,
      gender,
      address,
      parent,
    });

    res.status(201).json(newStudent);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const getStudentsByClass = async (req, res) => {
  const { class: className, section } = req.params;
  try {
    const students = await Student.find({ class: className, section })
      .sort({ rollNumber: 1 })
      .populate("user", "isActive"); 

    res.json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
