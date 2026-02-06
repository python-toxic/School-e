import { useState, useEffect } from "react";
import { Select, SelectItem } from "../../components/ui/Select.jsx";
import { useNavigate } from "react-router-dom";
import { useUser } from "../../context/UserContext.jsx";

export default function AdminStudents() {
  const navigate = useNavigate();
  const { user } = useUser();
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedSection, setSelectedSection] = useState("");
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const showStudents = selectedClass && selectedSection;

  useEffect(() => {
    if (selectedClass && selectedSection) {
      fetchStudents();
    } else {
      setStudents([]);
    }
  }, [selectedClass, selectedSection]);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await fetch(
        `http://localhost:5000/api/students/class/${selectedClass}/section/${selectedSection}`,
        {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        }
      );
      if (!response.ok) {
        throw new Error("Failed to fetch students");
      }
      const data = await response.json();
      setStudents(data);
    } catch (err) {
      setError(err.message);
      setStudents([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">
        Student Management
      </h1>

      {/* Class & Section Selection */}
      <div className="flex gap-4 items-center mb-6">
        <div style={{ width: "150px" }}>
          <Select value={selectedClass} onValueChange={setSelectedClass}>
            <SelectItem value="9">Class 9</SelectItem>
            <SelectItem value="10">Class 10</SelectItem>
          </Select>
        </div>

        <div style={{ width: "150px" }}>
          <Select value={selectedSection} onValueChange={setSelectedSection}>
            <SelectItem value="A">Section A</SelectItem>
            <SelectItem value="B">Section B</SelectItem>
          </Select>
        </div>

        <button
          onClick={() => navigate("/admin/admission")}
          className="ml-auto bg-blue-600 text-white px-5 py-2 rounded-xl hover:bg-blue-700"
        >
          + New Admission
        </button>
      </div>

      {/* Division Heading */}
      {showStudents && (
        <h2 className="text-lg font-semibold mb-3">
          Students of Class {selectedClass} – Section {selectedSection}
        </h2>
      )}

      {error && <div className="text-red-500 mb-4">{error}</div>}

      {/* Students List */}
      <div className="bg-white rounded-2xl shadow overflow-hidden">
        {!showStudents ? (
          <div className="p-6 text-center text-gray-500">
            Please select Class and Section to view students
          </div>
        ) : loading ? (
          <div className="p-6 text-center text-gray-500">Loading...</div>
        ) : students.length > 0 ? (
          <table className="w-full text-sm">
            <thead className="bg-gray-100 text-left">
              <tr>
                <th className="p-3">Roll No</th>
                <th className="p-3">Name</th>
                <th className="p-3">Student ID</th>
                <th className="p-3">Phone</th>
              </tr>
            </thead>

            <tbody>
              {students.map((student) => (
                <tr key={student._id} className="border-t">
                  <td className="p-3">{student.rollNumber || "-"}</td>
                  <td className="p-3 font-medium">
                    {student.name || student.studentId}
                  </td>
                  <td className="p-3">{student.studentId}</td>
                  <td className="p-3">{student.phone}</td>
                </tr>
              ))}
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
