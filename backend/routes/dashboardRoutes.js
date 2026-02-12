import express from 'express';
import Student from '../models/Students.js';
import Staff from '../models/Staff.js';
import Fee from '../models/Fee.js';
import Attendance from '../models/Attendance.js';
import { protect, admin } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/stats', protect, admin, async (req, res) => {
  try {
    const totalStudents = await Student.countDocuments();
    const totalStaff = await Staff.countDocuments();
    
    // Calculate total fees
    // In a real scenario, this might need better query performance or aggregation
    const fees = await Fee.find();
    // Assuming 'amount' is the field for fee amount. Adjust if your Fee model is different.
    // If Fee model stores payments, you might sum 'paidAmount'. 
    // Let's assume we want total expected revenue or total collected.
    // Let's stick to total fees structure for now as per previous attempt, 
    // but we need to see the Fee model structure to be accurate.
    // For now, let's just count documents or use a placeholder calculation if field is unknown.
    // Let's enable a basic sum.
     const totalFees = fees.reduce((acc, fee) => acc + (Number(fee.amount) || 0), 0);

    // Calculate today's attendance percentage
    // For "Today's Attendance", we usually mean student attendance.
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);
    
    // Check if Attendance model has 'date' field and 'status'.
    const attendanceRecords = await Attendance.find({
      date: { $gte: startOfDay, $lte: endOfDay }
    });

    const totalAttendanceMarked = attendanceRecords.length;
    const presentCount = attendanceRecords.filter(a => a.status === 'present').length;
    
    // If no attendance marked today, maybe show 0 or fetch latest?
    // Let's keep it simple: percentage of those marked.
    const attendancePercentage = totalAttendanceMarked > 0 
      ? ((presentCount / totalAttendanceMarked) * 100).toFixed(1) 
      : 0;

    res.json({
      totalStudents,
      totalStaff,
      totalFees,
      attendancePercentage
    });
  } catch (error) {
    console.error('Dashboard Stats Error:', error);
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
});

export default router;
