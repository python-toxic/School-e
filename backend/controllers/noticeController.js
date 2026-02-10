import Notice from "../models/Notice.js";
import Student from "../models/Students.js";

// @desc    Create a new notice
// @route   POST /api/notices
// @access  Private/Admin
export const createNotice = async (req, res) => {
  try {
    const { title, message, type, audience, targetClass, targetSection } = req.body;

    if (!title || !message || !type || !audience) {
        return res.status(400).json({ message: "Please fill in all fields" });
    }

    const notice = new Notice({
      title,
      message,
      type,
      audience,
      targetClass,
      targetSection,
      postedBy: req.user._id, 
    });

    const createdNotice = await notice.save();
    res.status(201).json(createdNotice);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// @desc    Get all notices
// @route   GET /api/notices
// @access  Private (Admin/Teacher/Student/Parent)
export const getNotices = async (req, res) => {
  try {
    const role = req.user.role;
    let filter = {};

    if (role === "admin") {
      // Admin sees all
    } else if (role === "student") {
        const student = await Student.findOne({ user: req.user._id });
        if (student) {
            filter = {
                $or: [
                    { audience: "all" },
                    { 
                        audience: "students",
                        $and: [
                             { $or: [ { targetClass: { $exists: false } }, { targetClass: student.class } ] },
                             { $or: [ { targetSection: { $exists: false } }, { targetSection: student.section } ] }
                        ]
                    }
                ]
            };
        } else {
            // Fallback if student profile not found (shouldn't happen for active students)
            filter = { audience: { $in: ["all", "students"] } };
        }
    } else {
      const audienceFilter = ["all"];
      if (role === "teacher") audienceFilter.push("teachers", "staff");
      if (role === "parent") audienceFilter.push("parents");
      
      filter = {
        $or: [
          { audience: { $in: audienceFilter } },
          { postedBy: req.user._id }
        ]
      };
    }

    const notices = await Notice.find(filter)
      .sort({ createdAt: -1 })
      .populate("postedBy", "name email");
      
    res.json(notices);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// @desc    Delete a notice
// @route   DELETE /api/notices/:id
// @access  Private/Admin
export const deleteNotice = async (req, res) => {
  try {
    const notice = await Notice.findById(req.params.id);

    if (notice) {
        await Notice.deleteOne({ _id: req.params.id }); 
      res.json({ message: "Notice removed" });
    } else {
      res.status(404).json({ message: "Notice not found" });
    }
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};
