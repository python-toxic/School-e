import React, { useEffect, useState } from "react";
import { Select, SelectItem } from "../../components/ui/Select.jsx";
import { useUser } from "../../context/UserContext.jsx";
import apiClient from "../../lib/apiClient";

export default function TeacherStudent() {
  const { user } = useUser();
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState(null); // { _id, name, section }
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await apiClient.get('/classes');
        const all = Array.isArray(res.data) ? res.data : (res.data && res.data.data ? res.data.data : []);
        // classes include populated classTeacher (now also has .user)
        // Prefer matching by linked user id (classTeacher.user), then by employeeId <-> user.externalId,
        // then fall back to name comparison for older records.
        const myClasses = all.filter(c => {
          if (!c.classTeacher || !user) return false;
          const userId = user._id || user.id;
          const teacherUser = c.classTeacher.user;
          if (teacherUser) {
            const teacherUserId = teacherUser._id || teacherUser;
            if (String(teacherUserId) === String(userId)) return true;
          }
          // match by employeeId <-> externalId (admin-created mapping)
          if (c.classTeacher.employeeId && (user.externalId || user.identifier)) {
            if (String(c.classTeacher.employeeId) === String(user.externalId || user.identifier)) return true;
          }
          if (c.classTeacher.name && user.name) {
            return c.classTeacher.name === user.name;
          }
          return false;
        });
        setClasses(myClasses);
        if (myClasses.length > 0) setSelectedClass(myClasses[0]);
      } catch (e) {
        console.error('Failed to load classes for teacher', e);
      }
    };
    load();
  }, [user]);

  useEffect(() => {
    const loadStudents = async () => {
      if (!selectedClass) return setStudents([]);
      setLoading(true);
      try {
        // backend expects class name and section
        const res = await apiClient.get(`/students/class/${selectedClass.name}/section/${selectedClass.section}`);
        setStudents(Array.isArray(res.data) ? res.data : (res.data && res.data.data ? res.data.data : []));
      } catch (e) {
        console.error('Failed to load students for class', e);
        setStudents([]);
      } finally {
        setLoading(false);
      }
    };
    loadStudents();
  }, [selectedClass]);

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Students</h1>
      <p className="text-gray-600 mb-4">Students for classes you are assigned to.</p>

      <div className="flex items-center gap-4 mb-6">
        <div className="w-48">
          <label className="text-xs font-semibold text-gray-500">Class</label>
          <Select value={selectedClass?._id || ''} onValueChange={(val) => setSelectedClass(classes.find(c => c._id === val) || null)}>
            <SelectItem value="">Select class</SelectItem>
            {classes.map(c => (
              <SelectItem key={c._id} value={c._id}>{`Class ${c.name} - ${c.section}`}</SelectItem>
            ))}
          </Select>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow overflow-hidden">
        {(!selectedClass) ? (
          <div className="p-6 text-center text-gray-500">You are not assigned to any class or please select one.</div>
        ) : loading ? (
          <div className="p-6 text-center text-gray-500">Loading students...</div>
        ) : students.length === 0 ? (
          <div className="p-6 text-center text-gray-500">No students found for this class/section.</div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-left">
              <tr>
                <th className="p-3">Roll</th>
                <th className="p-3">Name</th>
                <th className="p-3">ID</th>
                <th className="p-3">Parent</th>
                <th className="p-3">Contact</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {students.map(s => (
                <tr key={s._id} className="border-t hover:bg-gray-50">
                  <td className="p-3">{s.rollNumber || '-'}</td>
                  <td className="p-3 font-medium">{s.name}</td>
                  <td className="p-3">{s.studentId || s.admissionNumber || '-'}</td>
                  <td className="p-3">{s.guardian?.name || '-'}</td>
                  <td className="p-3">{s.guardian?.phone || s.phone || '-'}</td>
                  <td className="p-3">{s.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}


const th = {
  border: "1px solid #ddd",
  padding: "12px",
  backgroundColor: "#f9fafb",
  textAlign: "center",
};

const td = {
  border: "1px solid #ddd",
  padding: "10px",
  textAlign: "center",
};
