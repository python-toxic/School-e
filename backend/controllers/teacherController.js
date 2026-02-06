import Teacher from "../models/Teachers.js";

// Get All Teachers
export const getAllTeachers = async (req, res) => {
  try {
    const teachers = await Teacher.find().populate("user", "identifier isActive");
    res.json(teachers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Create Teacher (Profile only, strictly speaking, but usually coupled with User creation in UI)
export const createTeacher = async (req, res) => {
  const {
    user, // ObjectId from User
    employeeId,
    name,
    email,
    department,
    designation,
    subjects,
    phone,
    qualification,
    address,
    dateOfJoining
  } = req.body;

  try {
    const newTeacher = await Teacher.create({
      user,
      employeeId,
      name,
      email,
      department,
      designation,
      subjects,
      phone,
      qualification,
      address, // Note: Schema might need address field, adding it blindly but useful
      dateOfJoining
    });
    res.status(201).json(newTeacher);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
