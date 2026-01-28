import { useState } from "react";
import { Select, SelectItem } from "../../components/ui/Select.jsx";
import attendanceData from "../../data/Admin/Attendance.data.js";

export default function AdminAttendance() {
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedSection, setSelectedSection] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const showStudents = selectedClass && selectedSection;

  const divisionStudents = showStudents
    ? attendanceData
        .filter(
          (student) =>
            student.class === selectedClass &&
            student.section === selectedSection
        )
        .filter((student) =>
          `${student.name} ${student.roll} ${student.parent} ${student.contact_No}`
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
        )
    : [];

  const getAttendancePercentage = (attended, total) =>
    total === 0 ? 0 : Math.round((attended / total) * 100);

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
              </tr>
            </thead>

            <tbody>
              {divisionStudents.map((student) => {
                const percentage = getAttendancePercentage(
                  student.lecturesAttended,
                  student.totalLectures
                );

                return (
                  <tr key={student.id} className="border-t">
                    <td className="p-3">{student.roll}</td>
                    <td className="p-3 font-medium">{student.name}</td>
                    <td className="p-3">{student.parent}</td>
                    <td className="p-3">{student.contact_No}</td>
                    <td className="p-3">{student.lecturesAttended}</td>
                    <td className="p-3">{student.totalLectures}</td>
                    <td className="p-3 font-semibold">
                      <span
                        className={`px-2 py-1 rounded ${
                          percentage >= 75
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {percentage}%
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <div className="p-6 text-center text-gray-500">
            No students found in this division
          </div>
        )}
      </div>
    </div>
  );
}
