import { useState } from "react";
import { Select, SelectItem } from "../../components/ui/Select.jsx";
import { useNavigate } from "react-router-dom";
import studentsData from "../../data/Admin/student.data";

export default function AdminStudents() {
  const navigate = useNavigate();
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedSection, setSelectedSection] = useState("");

  const filteredStudents = studentsData.filter((student) => {
    return (
      (selectedClass ? student.class === selectedClass : true) &&
      (selectedSection ? student.section === selectedSection : true)
    );
  });

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">
        Student Management
      </h1>

      {/* Filters + New Admission */}
      <div className="flex flex-wrap gap-4 items-center mb-6">
        <div  style={{width:"150px"}}>
        <Select value={selectedClass} onValueChange={setSelectedClass} >
          <SelectItem value="9">Class 9</SelectItem>
          <SelectItem value="10">Class 10</SelectItem>
        </Select>
        </div>

        <div style={{width:"150px"}}>

        <Select value={selectedSection} onValueChange={setSelectedSection}>
          <SelectItem value="A">Section A</SelectItem>
          <SelectItem value="B">Section B</SelectItem>
        </Select>
        </div>

        <button
          onClick={() => navigate("/admin/admission")}
          className="ml-auto bg-green-600 text-white px-5 py-2 rounded-xl hover:bg-green-700"
        >
          + New Admission
        </button>
      </div>

      {/* Students List */}
      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3">Roll No</th>
              <th className="p-3">Name</th>
              <th className="p-3">Class</th>
              <th className="p-3">Section</th>
              <th className="p-3">Parent</th>
            </tr>
          </thead>

          <tbody>
            {filteredStudents.length > 0 ? (
              filteredStudents.map((student) => (
                <tr key={student.id} className="border-t">
                  <td className="p-3">{student.roll}</td>
                  <td className="p-3 font-medium">
                    {student.name}
                  </td>
                  <td className="p-3">{student.class}</td>
                  <td className="p-3">{student.section}</td>
                  <td className="p-3">{student.parent}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="p-4 text-center text-gray-500">
                  No students found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
