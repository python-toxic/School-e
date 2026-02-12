import Fee from "../models/Fee.js";
import Student from "../models/Students.js"; // Note: File is Students.js, Model is Student

// @desc    Get fee status for all students in a class & section
// @route   GET /api/fees/class/:classId/section/:sectionId
export const getClassFeeStatus = async (req, res) => {
  try {
    const { classId, sectionId } = req.params;

    // 1. Get all students in the class/section
    const students = await Student.find({
      class: classId,
      section: sectionId,
    })
      .select("name studentId rollNumber phone class section")
      .sort({ rollNumber: 1 });

    if (!students) {
      return res.status(404).json({ message: "No students found" });
    }

    // 2. For each student, find their fee staus
    const studentFeeStatus = await Promise.all(
      students.map(async (student) => {
        const fees = await Fee.find({ student: student._id });

        // Calculate totals
        const totalAmount = fees.reduce((sum, fee) => sum + fee.amount, 0);
        const paidAmount = fees
          .filter((fee) => fee.status === "paid")
          .reduce((sum, fee) => sum + fee.amount, 0);
        
        const dueAmount = totalAmount - paidAmount;

        // Determine overall status
        let status = "No Fees";
        if (fees.length > 0) {
          if (dueAmount > 0) {
            // Check if any specific fee is overdue
            const now = new Date();
            const hasOverdue = fees.some(
              (fee) =>
                fee.status === "overdue" ||
                (fee.status === "pending" && new Date(fee.dueDate) < now)
            );
            status = hasOverdue ? "Overdue" : "Pending";
          } else {
            status = "Paid";
          }
        }

        return {
          _id: student._id,
          name: student.name,
          studentId: student.studentId,
          rollNumber: student.rollNumber,
          phone: student.phone,
          class: student.class,
          section: student.section,
          feeStatus: status,
          totalAmount,
          paidAmount,
          dueAmount,
        };
      })
    );

    res.json(studentFeeStatus);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all fees for a specific student
// @route   GET /api/fees/student/:studentId
export const getStudentFees = async (req, res) => {
  try {
    const fees = await Fee.find({ student: req.params.studentId }).sort({
      dueDate: -1,
    });
    res.json(fees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get fees for logged-in student
// @route   GET /api/fees/my-fees
export const getMyFees = async (req, res) => {
    try {
        const student = await Student.findOne({ user: req.user._id });
        if (!student) {
            return res.status(404).json({ message: "Student profile not found" });
        }
        
        const fees = await Fee.find({ student: student._id }).sort({ dueDate: -1 });
        res.json(fees);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Add a new fee record
// @route   POST /api/fees
export const addFee = async (req, res) => {
  try {
    const { studentId, title, amount, dueDate, remarks } = req.body;

    const student = await Student.findById(studentId);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    const fee = new Fee({
      student: studentId,
      title,
      amount,
      dueDate,
      remarks,
      status: "pending",
    });

    const createdFee = await fee.save();
    res.status(201).json(createdFee);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update fee status
// @route   PUT /api/fees/:id
export const updateFeeStatus = async (req, res) => {
  try {
    const { status, paymentMode, transactionId, remarks } = req.body;
    const fee = await Fee.findById(req.params.id);

    if (!fee) {
      return res.status(404).json({ message: "Fee record not found" });
    }

    fee.status = status || fee.status;
    if (status === "paid") {
      fee.paymentDate = Date.now();
    }
    if (paymentMode) fee.paymentMode = paymentMode;
    if (transactionId) fee.transactionId = transactionId;
    if (remarks) fee.remarks = remarks;

    const updatedFee = await fee.save();
    res.json(updatedFee);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
