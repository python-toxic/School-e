import React, { useState, useEffect } from "react";
import axios from "axios";
import { Select, SelectItem } from "../../components/ui/Select.jsx";
import { AttendancePieChart } from "../../components/ui/AttendancePieChart.jsx";
import { Loader2, X } from "lucide-react";

export default function AdminAttendance() {
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedSection, setSelectedSection] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [attendanceData, setAttendanceData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [studentChartData, setStudentChartData] = useState([]);
  const [chartLoading, setChartLoading] = useState(false);

  // Fetch class attendance 
  useEffect(() => {
    if (selectedClass && selectedSection) {
      setLoading(true);
      // Assuming backend is on port 5000 and the route is /api/attendance/class/:classId/section/:sectionId
      axios.get(`http://localhost:5000/api/attendance/class/${selectedClass}/section/${selectedSection}`)
        .then((res) => {
          setAttendanceData(res.data);
          setLoading(false);
        })
        .catch((err) => {
          console.error("Failed to fetch class attendance", err);
          setLoading(false);
        });
    } else {
      setAttendanceData([]);
    }
  }, [selectedClass, selectedSection]);

  // Handle View Details
  const handleViewDetails = (student) => {
    setSelectedStudent(student);
    setChartLoading(true);
    axios.get(`http://localhost:5000/api/attendance/student/${student.id}`)
      .then((res) => {
        setStudentChartData(res.data);
        setChartLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch student attendance", err);
        setChartLoading(false);
      });
  };

  const closeModal = () => {
    setSelectedStudent(null);
    setStudentChartData([]);
  };

  const showStudents = selectedClass && selectedSection;

  const divisionStudents = showStudents
    ? attendanceData
      .filter((student) =>
        `${student.name} ${student.roll} ${student.parent} ${student.contact_No}`
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
      )
    : [];

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">
        Attendance Management
      </h1>

      {/* Class & Section Selection */}
      <div className="flex gap-4 items-center mb-6">
        <div className="w-[150px]">
          <Select value={selectedClass} onValueChange={setSelectedClass}>
            <SelectItem value="9">Class 9</SelectItem>
            <SelectItem value="10">Class 10</SelectItem>
          </Select>
        </div>

        <div className="w-[150px]">
          <Select value={selectedSection} onValueChange={setSelectedSection}>
            <SelectItem value="A">Section A</SelectItem>
            <SelectItem value="B">Section B</SelectItem>
          </Select>
        </div>
      </div>

      {/* Search */}
      {showStudents && (
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search by name, roll no, parent or contact"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full md:w-1/2 px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      )}

      {/* Division Heading */}
      {showStudents && (
        <h2 className="text-lg font-semibold mb-3">
          Students of Class {selectedClass} – Section {selectedSection}
        </h2>
      )}

      {/* Students Table */}
      <div className="bg-white rounded-2xl shadow overflow-hidden">
        {!showStudents ? (
          <div className="p-6 text-center text-gray-500">
            Please select Class and Section to view students
          </div>
        ) : loading ? (
          <div className="p-12 text-center text-gray-500 flex justify-center items-center">
            <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
            <span className="ml-2">Loading attendance data...</span>
          </div>
        ) : divisionStudents.length > 0 ? (
          <table className="w-full text-sm">
            <thead className="bg-gray-100 text-left">
              <tr>
                <th className="p-3">Roll No</th>
                <th className="p-3">Name</th>
                <th className="p-3">Parent</th>
                <th className="p-3">Contact No</th>
                <th className="p-3">Lectures Attended</th>
                <th className="p-3">Total Lectures</th>
                <th className="p-3">Attendance %</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>

            <tbody>
              {divisionStudents.map((student) => {
                const percentage = student.attendancePercentage;

                return (
                  <tr key={student.id} className="border-t hover:bg-gray-50 transition-colors">
                    <td className="p-3">{student.roll}</td>
                    <td className="p-3 font-medium">{student.name}</td>
                    <td className="p-3">{student.parent}</td>
                    <td className="p-3">{student.contact_No}</td>
                    <td className="p-3 text-center">{student.lecturesAttended}</td>
                    <td className="p-3 text-center">{student.totalLectures}</td>
                    <td className="p-3 font-semibold">
                      <span
                        className={`px-2 py-1 rounded ${percentage >= 75
                            ? "bg-green-100 text-green-700"
                            : percentage >= 50
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-red-100 text-red-700"
                          }`}
                      >
                        {percentage}%
                      </span>
                    </td>
                    <td className="p-3">
                      <button
                        onClick={() => handleViewDetails(student)}
                        className="px-3 py-1 text-xs font-semibold text-white bg-blue-600 rounded hover:bg-blue-700 transition"
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <div className="p-6 text-center text-gray-500">
            No students found in this division or no records available.
          </div>
        )}
      </div>

      {/* Modal for Pie Chart */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200 relative">

            {/* Modal Header */}
            <div className="flex justify-between items-center p-4 border-b">
              <div>
                <h3 className="text-xl font-bold text-gray-800">{selectedStudent.name}</h3>
                <p className="text-sm text-gray-500">Roll No: {selectedStudent.roll} | Class: {selectedClass}-{selectedSection}</p>
              </div>
              <button onClick={closeModal} className="text-gray-500 hover:text-gray-700 p-1 rounded-full hover:bg-gray-100 transition">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              {chartLoading ? (
                <div className="flex justify-center items-center py-12">
                  <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
                </div>
              ) : (
                <AttendancePieChart data={studentChartData} />
              )}
            </div>

            {/* Modal Footer (Optional stats summary or close button) */}
            <div className="bg-gray-50 p-4 border-t text-right">
              <button
                onClick={closeModal}
                className="px-4 py-2 bg-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-300 transition"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
