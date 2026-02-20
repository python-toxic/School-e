import { useState, useEffect } from "react";
import { Select, SelectItem } from "../../components/ui/Select.jsx";
import { Button } from "../../components/ui/button.jsx";
import { Input } from "../../components/ui/input.jsx";
import AdminAcademicsControls from "../../components/Academics/AdminAcademicsControls.jsx";
import AdminTimetableEditor from "../../components/Academics/AdminTimetableEditor.jsx";
import WeeklyTimetable from "../../components/Academics/WeeklyTimetable.jsx";
import { useUser } from "../../context/UserContext.jsx";
import { BookOpen, Calendar, Users, Plus, Check } from "lucide-react";
import apiClient from "../../lib/apiClient";

export default function AdminAcademics() {
  const { user } = useUser();
  const [activeTab, setActiveTab] = useState("classes"); // 'classes' | 'timetable'

  // Timetable State
  const [timetable, setTimetable] = useState([]);
  const [mode, setMode] = useState("VIEW");

  // Classes State
  const [classes, setClasses] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(false);

  // Modal State
  const [showClassModal, setShowClassModal] = useState(false);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [showFeesModal, setShowFeesModal] = useState(false);
  const [showViewFeesModal, setShowViewFeesModal] = useState(false);
  const [selectedClass, setSelectedClass] = useState(null);

  // Forms
  const [newClass, setNewClass] = useState({ name: "", section: "", feeStructure: [{ title: 'Tuition', amount: 0 }] });
  const [assignTeacherId, setAssignTeacherId] = useState("");
  const [editingFees, setEditingFees] = useState([{ title: 'Tuition', amount: 0 }]);

  useEffect(() => {
    if (activeTab === "classes") {
      fetchClasses();
      fetchTeachers();
    }
  }, [activeTab]);

  const fetchClasses = async () => {
    try {
      const res = await apiClient.get(`/classes`);
      setClasses(Array.isArray(res.data) ? res.data : []);
    } catch (e) {
      console.error(e);
    }
  };

  const fetchTeachers = async () => {
    try {
      const res = await apiClient.get(`/teachers`);
      setTeachers(Array.isArray(res.data) ? res.data : []);
    } catch (e) {
      console.error(e);
    }
  };

  const handleCreateClass = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // ensure amounts are numbers
      const payload = { ...newClass, feeStructure: (newClass.feeStructure || []).map(f => ({ title: f.title, amount: Number(f.amount) })) };
      const res = await apiClient.post(`/classes`, payload);
      if (res.status === 201 || res.status === 200) {
        setShowClassModal(false);
        fetchClasses();
        setNewClass({ name: "", section: "", feeStructure: [{ title: 'Tuition', amount: 0 }] });
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const openFeesModal = (cls) => {
    setSelectedClass(cls);
    setEditingFees(Array.isArray(cls.feeStructure) && cls.feeStructure.length ? cls.feeStructure.map(f => ({ title: f.title, amount: f.amount })) : [{ title: 'Tuition', amount: 0 }]);
    setShowFeesModal(true);
  };

  const openViewFeesModal = (cls) => {
    setSelectedClass(cls);
    setShowViewFeesModal(true);
  };

  const handleUpdateFees = async () => {
    if (!selectedClass) return;
    setLoading(true);
    try {
      const payload = { feeStructure: editingFees.map(f => ({ title: f.title, amount: Number(f.amount) })) };
      const res = await apiClient.put(`/classes/${selectedClass._id}/fees`, payload);
      if (res.status === 200) {
        setShowFeesModal(false);
        fetchClasses();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleAssignTeacher = async () => {
    if (!selectedClass || !assignTeacherId) return;
    setLoading(true);
    try {
      const res = await apiClient.put(`/classes/${selectedClass._id}/teacher`, { teacherId: assignTeacherId });
      if (res.status === 200) {
        setShowAssignModal(false);
        fetchClasses();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const openAssignModal = (cls) => {
    setSelectedClass(cls);
    setAssignTeacherId(cls.classTeacher?._id || "");
    setShowAssignModal(true);
  };

  return (
    <div className="p-8 max-w-[1600px] mx-auto min-h-screen">

      {/* Header with Tabs */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-blue-600" />
            Academics Management
          </h1>
          <p className="text-gray-500 mt-1 ml-11">Manage classes, teachers, and timestamps</p>
        </div>

        <div className="flex bg-white p-1 rounded-xl shadow-sm border border-gray-200">
          <button
            onClick={() => setActiveTab("classes")}
            className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === "classes"
                ? "bg-blue-600 text-white shadow-md"
                : "text-gray-600 hover:bg-gray-50"
              }`}
          >
            Class Management
          </button>
          <button
            onClick={() => setActiveTab("timetable")}
            className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === "timetable"
                ? "bg-blue-600 text-white shadow-md"
                : "text-gray-600 hover:bg-gray-50"
              }`}
          >
            Timetable
          </button>
        </div>
      </div>

      {/* CLASS MANAGEMENT TAB */}
      {activeTab === "classes" && (
        <div className="bg-white rounded-3xl shadow-xl shadow-blue-900/5 overflow-hidden border border-gray-100">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/30">
            <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-500" />
              Active Classes & Teachers
            </h2>
            <Button onClick={() => setShowClassModal(true)} className="rounded-xl">
              <Plus className="w-4 h-4 mr-2" />
              Add New Class
            </Button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50/50">
                <tr>
                  <th className="py-4 px-6 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Class Name</th>
                  <th className="py-4 px-6 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Section</th>
                  <th className="py-4 px-6 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Class Teacher</th>
                  <th className="py-4 px-6 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {classes.length === 0 ? (
                  <tr><td colSpan="4" className="p-8 text-center text-gray-500">No classes found. Add one to get started.</td></tr>
                ) : classes.map(cls => (
                  <tr key={cls._id} className="hover:bg-blue-50/30 transition-colors">
                    <td className="py-4 px-6 font-semibold text-gray-800">{cls.name}</td>
                    <td className="py-4 px-6">
                      <span className="px-2 py-1 rounded bg-gray-100 text-gray-600 font-medium text-sm">{cls.section}</span>
                    </td>
                    <td className="py-4 px-6">
                      {cls.classTeacher ? (
                        <div className="flex items-center gap-2 text-blue-700 font-medium">
                          <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-xs">
                            {cls.classTeacher.name[0]}
                          </div>
                          {cls.classTeacher.name}
                        </div>
                      ) : (
                        <span className="text-gray-400 text-sm italic">Not Assigned</span>
                      )}
                    </td>
                    <td className="py-4 px-6 text-right">
                      <Button
                        variant="outline" size="sm"
                        onClick={() => openAssignModal(cls)}
                        className="h-8 text-xs border-blue-200 text-blue-600 hover:bg-blue-50"
                      >
                        Assign Teacher
                      </Button>
                      <Button
                        variant="outline" size="sm"
                        onClick={() => openFeesModal(cls)}
                        className="ml-2 h-8 text-xs border-green-200 text-green-600 hover:bg-green-50"
                      >
                        Edit Fees
                      </Button>
                      <Button
                        variant="ghost" size="sm"
                        onClick={() => openViewFeesModal(cls)}
                        className="ml-2 h-8 text-xs border-gray-200 text-gray-700 hover:bg-gray-50"
                      >
                        View Fees
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* VIEW FEES MODAL (read-only) */}
      {showViewFeesModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden p-6 space-y-4">
            <h3 className="text-lg font-bold text-gray-800">Fees Structure for {selectedClass?.name} - {selectedClass?.section}</h3>
            <div className="space-y-2">
              {(selectedClass?.feeStructure || []).length === 0 ? (
                <p className="text-sm text-gray-500">No fee structure defined for this class.</p>
              ) : (
                <ul className="divide-y divide-gray-100">
                  {selectedClass.feeStructure.map((f, i) => (
                    <li key={i} className="flex justify-between py-2">
                      <span className="text-gray-700">{f.title}</span>
                      <span className="font-medium text-gray-900">{Number(f.amount).toLocaleString()}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="flex justify-end">
              <Button variant="ghost" onClick={() => setShowViewFeesModal(false)}>Close</Button>
            </div>
          </div>
        </div>
      )}

      {/* TIMETABLE TAB */}
      {activeTab === "timetable" && (
        <div className="w-full space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex flex-wrap items-center gap-4 w-full bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-56">
              <Select value={mode} onValueChange={setMode}>
                <SelectItem value="VIEW">View Timetable</SelectItem>
                <SelectItem value="EDIT">Design Timetable</SelectItem>
              </Select>
            </div>

            {mode === "VIEW" && (
              <AdminAcademicsControls setTimetable={setTimetable} />
            )}
          </div>

          {mode === "VIEW" && timetable.length > 0 && (
            <WeeklyTimetable timetable={timetable} mode="admin" />
          )}

          {mode === "EDIT" && <AdminTimetableEditor />}
        </div>
      )}

      {/* ADD CLASS MODAL */}
      {showClassModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden p-6 space-y-4">
            <h3 className="text-lg font-bold text-gray-800">Create New Class</h3>
            <form onSubmit={handleCreateClass} className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700">Class Name</label>
                <Select value={newClass.name} onValueChange={(val) => setNewClass({ ...newClass, name: val })}>
                  {[9, 10, 11, 12].map(num => (
                    <SelectItem key={num} value={num.toString()}>Class {num}</SelectItem>
                  ))}
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Section</label>
                <Select value={newClass.section} onValueChange={(val) => setNewClass({ ...newClass, section: val })}>
                  {["A", "B", "C", "D"].map(sec => (
                    <SelectItem key={sec} value={sec}>Section {sec}</SelectItem>
                  ))}
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">Tuition Fee</label>
                <Input type="number" value={newClass.feeStructure?.[0]?.amount || 0} onChange={(e) => setNewClass({ ...newClass, feeStructure: [{ title: 'Tuition', amount: e.target.value }] })} />
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <Button type="button" variant="ghost" onClick={() => setShowClassModal(false)}>Cancel</Button>
                <Button type="submit" disabled={loading}>Create</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT FEES MODAL */}
      {showFeesModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden p-6 space-y-4">
            <h3 className="text-lg font-bold text-gray-800">Edit Fees for {selectedClass?.name} - {selectedClass?.section}</h3>
            <div className="space-y-2">
              {editingFees.map((f, idx) => (
                <div key={idx} className="flex gap-2 items-center">
                  <Input className="flex-1" value={f.title} onChange={(e) => setEditingFees(editingFees.map((it,i)=> i===idx?{...it,title:e.target.value}:it))} />
                  <Input type="number" className="w-36" value={f.amount} onChange={(e) => setEditingFees(editingFees.map((it,i)=> i===idx?{...it,amount:e.target.value}:it))} />
                </div>
              ))}
            </div>
            <div className="flex justify-between">
              <Button variant="ghost" onClick={() => setShowFeesModal(false)}>Cancel</Button>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setEditingFees([...editingFees, { title: 'Other', amount: 0 }])}>Add Row</Button>
                <Button onClick={handleUpdateFees} disabled={loading}>{loading? 'Saving...':'Save Fees'}</Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ASSIGN TEACHER MODAL */}
      {showAssignModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden p-6 space-y-4">
            <h3 className="text-lg font-bold text-gray-800">Assign Class Teacher</h3>
            <p className="text-sm text-gray-500">
              Select a teacher for <strong>Class {selectedClass?.name} - {selectedClass?.section}</strong>
            </p>

            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Teacher</label>
              <select
                className="w-full h-11 rounded-xl border border-gray-200 bg-gray-50 px-4 text-sm outline-none focus:ring-2 focus:ring-blue-500/20"
                value={assignTeacherId}
                onChange={(e) => setAssignTeacherId(e.target.value)}
              >
                <option value="">Select Teacher</option>
                {teachers.map(t => (
                  <option key={t._id} value={t._id}>
                    {t.name} ({t.employeeId})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex justify-end gap-2 pt-4">
              <Button type="button" variant="ghost" onClick={() => setShowAssignModal(false)}>Cancel</Button>
              <Button type="button" onClick={handleAssignTeacher} disabled={loading}>
                {loading ? "Saving..." : "Save Assignment"}
              </Button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
