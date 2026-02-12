import express from 'express';
import Student from '../models/Students.js';
import Staff from '../models/Staff.js';
import Fee from '../models/Fee.js';
import Attendance from '../models/Attendance.js';
import Notice from '../models/Notice.js';
import Timetable from '../models/Timetable.js';
import ExamSchedule from '../models/ExamSchedule.js';
import { protect, admin } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/stats', protect, admin, async (req, res) => {
  try {
    const totalStudents = await Student.countDocuments();
    const totalStaff = await Staff.countDocuments();
    
    // Calculate total fees
    const fees = await Fee.find();
    const totalFees = fees.reduce((acc, fee) => acc + (Number(fee.amount) || 0), 0);

    // Calculate today's attendance percentage
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);
    
    const attendanceRecords = await Attendance.find({
      date: { $gte: startOfDay, $lte: endOfDay }
    });

    const totalAttendanceMarked = attendanceRecords.length;
    const presentCount = attendanceRecords.filter(a => a.status === 'present').length;
    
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

// @desc    Get Student Dashboard Data
// @route   GET /api/dashboard/student
// @access  Private (Student)
router.get('/student', protect, async (req, res) => {
    try {
        // 1. Find the Student Profile associated with the logged-in User
        const student = await Student.findOne({ user: req.user._id });
        
        if (!student) {
            return res.status(404).json({ message: "Student profile not found" });
        }

        const { class: className, section } = student;
        const today = new Date();
        const currentDayName = today.toLocaleDateString("en-US", { weekday: "long" });

        // 2. Fetch Notices
        // Logic: Audience is 'all' OR ('students' AND (targetClass matches or is null))
        const notices = await Notice.find({
            $or: [
                { audience: "all" },
                { 
                    audience: "students", 
                    $or: [
                        { targetClass: null }, // Global student notices
                        { targetClass: "" },   // Empty string case
                        { targetClass: className } // Class specific
                    ]
                }
            ]
        }).sort({ createdAt: -1 }).limit(5);

        // Map notices to frontend format
        const formattedNotices = notices.map(n => ({
            title: n.title,
            date: new Date(n.date).toLocaleDateString("en-GB", { day: 'numeric', month: 'short' })
        }));

        // 3. Fetch Lectures (Timetable)
        const timetable = await Timetable.findOne({ 
            class: className, 
            section: section, 
            day: currentDayName 
        });

        const formattedLectures = timetable ? timetable.periods.map(p => ({
            subject: p.subject,
            time: `${p.startTime} - ${p.endTime}`
        })) : [];

        // 4. Fetch Exams
        const startOfToday = new Date();
        startOfToday.setHours(0,0,0,0);
        
        const exams = await ExamSchedule.find({
            class: className,
            date: { $gte: startOfToday }
        }).sort({ date: 1 }).limit(5);

        const formattedExams = exams.map(e => ({
            subject: e.subject,
            date: new Date(e.date).toLocaleDateString("en-GB", { day: 'numeric', month: 'short' })
        }));

        // 5. Fetch Birthdays (Social Connect)
        // Find students in same class/section whose birthday is in current month
        const currentMonth = today.getMonth(); // 0-11
        const currentDayDate = today.getDate();

        // MongoDB aggregation or fetch and filter. Since class size is small, fetch & filter is okay.
        // Or specific query:
        const classmates = await Student.find({
            class: className,
            section: section,
             // Optimization: We can't easily query month on standard Date field without aggregation or $expr
             // Let's fetch class students (usually 30-60) and filter in JS
        }).select("name dateOfBirth");

        const birthdays = classmates.filter(s => {
            if (!s.dateOfBirth) return false;
            const dob = new Date(s.dateOfBirth);
            return dob.getMonth() === currentMonth;
        }).map(s => {
            const dob = new Date(s.dateOfBirth);
            const isToday = dob.getDate() === currentDayDate;
            const isTomorrow = dob.getDate() === currentDayDate + 1;
            
            let dateStr = "";
            if (isToday) dateStr = "Birthday Today";
            else if (isTomorrow) dateStr = "Birthday Tomorrow";
            else dateStr = dob.toLocaleDateString("en-GB", { day: 'numeric', month: 'short' });

            return {
                name: s.name,
                date: dateStr
            };
        });

        res.json({
            name: student.name,
            notices: formattedNotices,
            lectures: formattedLectures,
            exams: formattedExams,
            social: birthdays
        });

    } catch (error) {
        console.error('Student Dashboard Error:', error);
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

export default router;
