import { useEffect, useState } from "react";
import { useUser } from "../../context/UserContext.jsx";
import { Select, SelectItem } from "../../components/ui/Select.jsx";
import apiClient from "../../lib/apiClient";

export default function TeacherAttendancePage() {
  const { user } = useUser();
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState(null);
  const [attendance, setAttendance] = useState({ date: new Date().toISOString().split('T')[0], isLocked: false, students: [] });
  const [presentRolls, setPresentRolls] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadClasses = async () => {
      try {
        const res = await apiClient.get('/classes');
        const all = Array.isArray(res.data) ? res.data : (res.data && res.data.data ? res.data.data : []);
        const my = all.filter(c => c.classTeacher && user && c.classTeacher.name === user.name);
        setClasses(my);
        if (my.length > 0) setSelectedClass(my[0]);
      } catch (e) {
        console.error('Failed loading classes', e);
      }
    };
    loadClasses();
  }, [user]);

  useEffect(() => {
    const loadStudents = async () => {
      if (!selectedClass) return setAttendance({ date: attendance.date, isLocked: false, students: [] });
      setLoading(true);
      try {
        const res = await apiClient.get(`/students/class/${selectedClass.name}/section/${selectedClass.section}`);
        const sts = Array.isArray(res.data) ? res.data : (res.data && res.data.data ? res.data.data : []);
        const mapped = sts.map(s => ({ studentId: s._id, rollNo: s.rollNumber || '', name: s.name || '', status: 'A' }));
        setAttendance({ date: attendance.date, isLocked: false, students: mapped });
      } catch (e) {
        console.error('Failed loading students', e);
        setAttendance({ date: attendance.date, isLocked: false, students: [] });
      } finally {
        setLoading(false);
      }
    };
    loadStudents();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedClass]);

  const toggleStatus = (studentId) => {
    setAttendance(prev => ({
      ...prev,
      students: prev.students.map(s => s.studentId === studentId ? { ...s, status: s.status === 'P' ? 'A' : 'P' } : s)
    }));
  };

  const markByRolls = () => {
    const present = presentRolls.split(',').map(r => Number(r.trim())).filter(Boolean);
    setAttendance(prev => ({
      ...prev,
      students: prev.students.map(s => ({ ...s, status: present.includes(Number(s.rollNo)) ? 'P' : 'A' }))
    }));
  };

  const submitAttendance = () => {
    setAttendance(prev => ({ ...prev, isLocked: true }));
    alert('Attendance locked locally.');
  };

  if (!user) return null;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-xl font-bold mb-4">Class Attendance</h2>

      <div className="flex items-center gap-4 mb-4">
        <div className="w-48">
          <label className="text-xs text-gray-500">Class</label>
          <Select value={selectedClass?._id || ''} onValueChange={(val) => setSelectedClass(classes.find(c => c._id === val) || null)}>
            <SelectItem value="">Select class</SelectItem>
            {classes.map(c => <SelectItem key={c._id} value={c._id}>{`Class ${c.name} - ${c.section}`}</SelectItem>)}
          </Select>
        </div>
        <div>
          <div className="text-sm text-gray-600">Date: {attendance.date}</div>
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700">Present Rolls (comma separated)</label>
        <div className="flex gap-2 mt-2">
          <input className="border rounded p-2 flex-1" value={presentRolls} onChange={(e) => setPresentRolls(e.target.value)} placeholder="e.g. 1,4,5" />
          <button onClick={markByRolls} className="px-3 py-2 bg-white border border-green-500 text-green-600 rounded">Apply</button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow overflow-hidden">
        {loading ? (
          <div className="p-6 text-center text-gray-500">Loading students...</div>
        ) : attendance.students.length === 0 ? (
          <div className="p-6 text-center text-gray-500">No students available for this class.</div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-left">
              <tr>
                <th className="p-3">Roll</th>
                <th className="p-3">Name</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {attendance.students.map(s => (
                <tr key={s.studentId} className="border-t hover:bg-gray-50">
                  <td className="p-3">{s.rollNo || '-'}</td>
                  <td className="p-3">{s.name}</td>
                  <td className="p-3">
                    <button disabled={attendance.isLocked} onClick={() => toggleStatus(s.studentId)} className={`px-3 py-1 rounded ${s.status === 'P' ? 'bg-green-100 text-green-700 border border-green-200' : 'bg-red-100 text-red-700 border border-red-200'}`}>
                      {s.status === 'P' ? 'Present' : 'Absent'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="flex justify-end mt-4">
        {!attendance.isLocked ? (
          <button onClick={submitAttendance} className="px-4 py-2 bg-white border border-green-500 text-green-600 rounded">Lock Attendance</button>
        ) : (
          <div className="text-green-600 font-semibold">Attendance Locked</div>
        )}
      </div>
    </div>
  );
}
