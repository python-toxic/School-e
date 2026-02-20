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
  const [classes, setClasses] = useState([]);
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

  useEffect(() => {
    // load classes from backend
    const load = async () => {
      try {
        const res = await fetch('/api/classes', { credentials: 'include' });
        if (!res.ok) return;
        const data = await res.json();
        // data may be array of classes
        setClasses(Array.isArray(data) ? data : (data && data.data ? data.data : []));
      } catch (e) {
        console.error('Failed to load classes', e);
      }
    };
    load();
  }, []);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await fetch(
        `/api/students/class/${selectedClass}/section/${selectedSection}`,
        { credentials: 'include' }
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
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Student Management</h1>
          <p className="text-gray-500 mt-1">View and manage student records</p>
        </div>

        <button
          onClick={() => navigate("/admin/admission")}
          className="bg-blue-600 text-white px-6 py-3 rounded-xl font-medium shadow-lg shadow-blue-600/20 hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-600/30 transition-all active:scale-95 flex items-center gap-2"
        >
          <span className="text-xl leading-none">+</span> New Admission
        </button>
      </div>

      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 mb-8">
        <div className="flex gap-4 items-end">
          <div className="w-48">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block ml-1">Class</label>
            <Select value={selectedClass} onValueChange={setSelectedClass}>
              <SelectItem value="">Select class</SelectItem>
              {Array.from(new Set(classes.map(c => c.name))).map((cn) => (
                <SelectItem key={cn} value={cn}>{`Class ${cn}`}</SelectItem>
              ))}
            </Select>
          </div>

          <div className="w-48">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block ml-1">Section</label>
            <Select value={selectedSection} onValueChange={setSelectedSection}>
              <SelectItem value="">Select section</SelectItem>
              {Array.from(new Set(classes.filter(c => c.name === selectedClass).map(c => c.section))).map((sec) => (
                <SelectItem key={sec} value={sec}>{`Section ${sec}`}</SelectItem>
              ))}
            </Select>
          </div>
        </div>
      </div>

      {showStudents && (
        <div className="mb-4 flex items-center gap-2">
          <div className="h-4 w-1 bg-blue-500 rounded-full"></div>
          <h2 className="text-lg font-semibold text-gray-800">
            Class {selectedClass} • Section {selectedSection}
          </h2>
        </div>
      )}

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-100 mb-6 flex items-center gap-3">
          <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
          {error}
        </div>
      )}

      <div className="bg-white rounded-3xl shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-gray-100 overflow-hidden min-h-[400px]">
        {!showStudents ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
            </div>
            <p className="text-lg font-medium">Select a Class and Section</p>
            <p className="text-sm">To view the student list, please make a selection above.</p>
          </div>
        ) : loading ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="font-medium animate-pulse">Loading students...</p>
          </div>
        ) : students.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50/80 border-b border-gray-100">
                  <th className="py-4 px-6 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Roll No</th>
                  <th className="py-4 px-6 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Student Name</th>
                  <th className="py-4 px-6 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">ID Number</th>
                  <th className="py-4 px-6 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Contact</th>
                  <th className="py-4 px-6 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {students.map((student) => (
                  <tr
                    key={student._id}
                    className="group hover:bg-blue-50/40 transition-colors duration-150"
                  >
                    <td className="py-4 px-6 text-sm text-gray-500 font-mono">
                      {student.rollNumber ? (
                        <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-md font-medium">{student.rollNumber}</span>
                      ) : (
                        <span className="text-gray-300">-</span>
                      )}
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 text-blue-700 flex items-center justify-center font-bold text-xs ring-2 ring-white shadow-sm">
                          {(student.name || "S")[0]}
                        </div>
                        <span className="font-semibold text-gray-900">{student.name || student.studentId}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-sm text-gray-500 font-mono">{student.studentId}</td>
                    <td className="py-4 px-6 text-sm text-gray-600">{student.phone}</td>
                    <td className="py-4 px-6 text-right">
                      <button className="text-blue-600 hover:text-blue-800 font-medium text-sm hover:underline opacity-0 group-hover:opacity-100 transition-opacity">
                        View Profile
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" /></svg>
            </div>
            <p className="font-medium text-gray-900">No students found</p>
            <p className="text-sm mt-1">There are no students registered in this class/section yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
