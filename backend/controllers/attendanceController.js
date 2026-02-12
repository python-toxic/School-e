import Attendance from "../models/Attendance.js";
import Student from "../models/Students.js";

// Get attendance summary for a class
export const getAttendanceByClass = async (req, res) => {
    try {
        const { classId, sectionId } = req.params;

        // 1. Find all students in this class/section
        const students = await Student.find({ class: classId, section: sectionId });

        if (!students.length) {
            // Return empty array instead of 404 to handle empty classes gracefully on frontend
            return res.status(200).json([]);
        }

        // 2. For each student, get attendance summary
        const attendanceSummary = await Promise.all(students.map(async (student) => {
            const totalLectures = await Attendance.countDocuments({ student: student._id });
            const lecturesAttended = await Attendance.countDocuments({ student: student._id, status: 'present' }); 

            // You might want to include 'late' or 'half-day' as attended or partial
            // taking strictly 'present' for now based on typical requirements

            return {
                id: student._id,
                roll: student.rollNumber,
                name: student.name,
                // In a real app, populate parent details. For now, returning placeholder or simple field
                // If parent is an ObjectId ref, we might need traverse it. 
                // Assuming client needs just a display string.
                parent: "Parent Info", 
                contact_No: student.phone,
                lecturesAttended,
                totalLectures,
                attendancePercentage: totalLectures === 0 ? 0 : Math.round((lecturesAttended / totalLectures) * 100)
            };
        }));

        res.status(200).json(attendanceSummary);

    } catch (error) {
        console.error("Error fetching class attendance:", error);
        res.status(500).json({ message: "Error fetching attendance", error: error.message });
    }
};

// Get detailed attendance for a student (for Pie Chart)
export const getAttendanceByStudent = async (req, res) => {
    try {
        const { studentId } = req.params;

        const attendanceRecords = await Attendance.find({ student: studentId });

        // Aggregate by status for Pie Chart
        const statusCounts = attendanceRecords.reduce((acc, record) => {
            acc[record.status] = (acc[record.status] || 0) + 1;
            return acc;
        }, {});

        // Format for Recharts
        const chartData = Object.keys(statusCounts).map(status => ({
            name: status.charAt(0).toUpperCase() + status.slice(1),
            value: statusCounts[status],
            color: getColorForStatus(status)
        }));
        
        // If data is empty, return empty array
        if (chartData.length === 0) {
             return res.status(200).json([]);
        }

        res.status(200).json(chartData);

    } catch (error) {
        console.error("Error fetching student attendance:", error);
        res.status(500).json({ message: "Error fetching student attendance", error: error.message });
    }
};

// Get logged-in student's attendance with filters
export const getStudentSelfAttendance = async (req, res) => {
    try {
        const student = await Student.findOne({ user: req.user._id });
        if (!student) {
            return res.status(404).json({ message: "Student profile not found" });
        }

        const { startDate, endDate } = req.query;
        
        let query = { student: student._id };

        if (startDate && endDate) {
            query.date = { 
                $gte: new Date(startDate), 
                $lte: new Date(endDate) 
            };
        } else if (startDate) {
             query.date = { $gte: new Date(startDate) };
        }

        const attendanceRecords = await Attendance.find(query).sort({ date: -1 });

        // Aggregate for Pie Chart
        const statusCounts = attendanceRecords.reduce((acc, record) => {
            const status = record.status.toLowerCase();
            acc[status] = (acc[status] || 0) + 1;
            return acc;
        }, {});

        const chartData = Object.keys(statusCounts).map(status => ({
            name: status.charAt(0).toUpperCase() + status.slice(1),
            value: statusCounts[status],
            color: getColorForStatus(status)
        }));

        res.json({
            stats: chartData,
            records: attendanceRecords
        });

    } catch (error) {
        console.error("Error fetching self attendance:", error);
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

const getColorForStatus = (status) => {
    const s = status.toLowerCase();
    switch (s) {
        case 'present': return '#10B981'; // Green
        case 'absent': return '#EF4444'; // Red
        case 'late': return '#F59E0B'; // Amber
        case 'half-day': return '#3B82F6'; // Blue
        case 'holiday': return '#6B7280'; // Gray
        default: return '#8884d8'; // Purple
    }
};
