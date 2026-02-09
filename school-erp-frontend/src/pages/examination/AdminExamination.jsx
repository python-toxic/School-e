import { useState, useEffect } from "react";
import axios from "axios";
import { Select, SelectItem } from "../../components/ui/Select.jsx";
import { useUser } from "../../context/UserContext.jsx";
import { Loader2, Trash2, Clock, Calendar, Plus, Search } from "lucide-react";

export default function AdminExamination() {
  const { user } = useUser();
  const [mode, setMode] = useState("VIEW");
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedSection, setSelectedSection] = useState("");
  const [searched, setSearched] = useState(false);

  const [timetable, setTimetable] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [subjects, setSubjects] = useState([]);

  // form state (EDIT mode)
  const [subject, setSubject] = useState("");
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");

  // Fetch subjects when class is selected
  useEffect(() => {
    if (selectedClass) {
      fetchSubjects();
    } else {
      setSubjects([]);
    }
  }, [selectedClass]);

  const fetchSubjects = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/subjects/class/${selectedClass}`, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setSubjects(res.data);
    } catch (err) {
      console.error("Failed to fetch subjects", err);
    }
  };

  useEffect(() => {
    if (searched && selectedClass && selectedSection) {
      fetchExams();
    } else {
      setTimetable([]);
    }
  }, [searched, selectedClass, selectedSection]);

  const fetchExams = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await axios.get(
        `http://localhost:5000/api/exams/class/${selectedClass}/section/${selectedSection}`,
        {
          headers: { Authorization: `Bearer ${user.token}` },
        }
      );
      setTimetable(response.data);
    } catch (err) {
      console.error("Failed to fetch exams", err);
      setError("Failed to load exam schedule.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    if (selectedClass && selectedSection) {
      setSearched(true);
      fetchExams();
    }
  };

  const handleEdit = () => {
    if (selectedClass && selectedSection) {
      setSearched(true);
      setMode("EDIT");
      fetchExams();
    }
  };

  const handleAddExam = async () => {
    if (!subject || !date || !startTime || !endTime) {
      alert("Please fill all fields");
      return;
    }

    try {
      const newExam = {
        class: selectedClass,
        section: selectedSection,
        subject,
        date,
        startTime,
        endTime,
      };

      const res = await axios.post("http://localhost:5000/api/exams/add", newExam, {
        headers: { Authorization: `Bearer ${user.token}` },
      });

      setTimetable([...timetable, res.data]);
      setSubject("");
      setDate("");
      setStartTime("");
      setEndTime("");
    } catch (err) {
      console.error("Failed to add exam", err);
      alert("Failed to add exam. Please try again.");
    }
  };

  const handleDeleteExam = async (id) => {
    if (!window.confirm("Are you sure you want to delete this exam?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/exams/${id}`, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      setTimetable(timetable.filter((t) => t._id !== id));
    } catch (err) {
      console.error("Failed to delete exam", err);
      alert("Failed to delete exam.");
    }
  }

  const showContent = selectedClass && selectedSection && searched;

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Examination Management</h1>
          <p className="text-gray-500 mt-1">Schedule and manage exams efficiently</p>
        </div>

        {/* Toggle Mode */}
        <div className="bg-gray-100 p-1 rounded-xl inline-flex">
          <button
            onClick={() => setMode("VIEW")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${mode === "VIEW" ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"
              }`}
          >
            View Schedule
          </button>
          <button
            onClick={() => {
              if (selectedClass && selectedSection) {
                setMode("EDIT");
                setSearched(true);
                fetchExams();
              } else {
                alert("Please select Class and Section first");
              }
            }}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${mode === "EDIT" ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"
              }`}
          >
            Edit Schedule
          </button>
        </div>
      </div>

      {/* Control Panel */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-wrap items-end gap-6">
          <div className="w-48 space-y-2">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider ml-1">Class</label>
            <Select value={selectedClass} onValueChange={(val) => { setSelectedClass(val); setSearched(false); }}>
              <SelectItem value="9">Class 9</SelectItem>
              <SelectItem value="10">Class 10</SelectItem>
            </Select>
          </div>

          <div className="w-48 space-y-2">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider ml-1">Section</label>
            <Select value={selectedSection} onValueChange={(val) => { setSelectedSection(val); setSearched(false); }}>
              <SelectItem value="A">Section A</SelectItem>
              <SelectItem value="B">Section B</SelectItem>
            </Select>
          </div>

          <button
            onClick={handleSearch}
            disabled={!selectedClass || !selectedSection}
            className="px-6 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg shadow-blue-600/20 flex items-center gap-2 font-medium h-11"
          >
            <Search className="w-4 h-4" />
            {searched ? "Refresh" : "Show Schedule"}
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-100 flex items-center gap-2 animate-in slide-in-from-top-2">
          <div className="w-2 h-2 rounded-full bg-red-500" />
          {error}
        </div>
      )}

      {/* Content Area */}
      {showContent && (
        <div className="space-y-6">

          {/* Add Exam Form (Only in EDIT mode) */}
          {mode === "EDIT" && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 animate-in slide-in-from-top-4">
              <div className="flex items-center gap-2 mb-6 pb-4 border-b border-gray-100">
                <div className="bg-green-100 p-2 rounded-lg">
                  <Plus className="w-5 h-5 text-green-700" />
                </div>
                <h2 className="font-bold text-gray-900 text-lg">Add New Exam</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">Subject</label>
                  {subjects.length > 0 ? (
                    <Select value={subject} onValueChange={setSubject}>
                      {subjects.map((sub) => (
                        <SelectItem key={sub._id || sub.name} value={sub.name}>
                          {sub.name}
                        </SelectItem>
                      ))}
                    </Select>
                  ) : (
                    <input
                      placeholder="e.g. Mathematics"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full h-11 border border-gray-200 rounded-xl px-4 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-gray-50/50"
                    />
                  )}
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">Date</label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full h-11 border border-gray-200 rounded-xl pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-gray-50/50"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">Start Time</label>
                  <div className="relative group">
                    <Clock className="w-4 h-4 text-gray-400 group-hover:text-blue-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none transition-colors" />
                    <input
                      type="time"
                      value={startTime}
                      onChange={(e) => setStartTime(e.target.value)}
                      className="w-full h-11 border border-gray-200 rounded-xl pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-gray-50/50"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">End Time</label>
                  <div className="relative group">
                    <Clock className="w-4 h-4 text-gray-400 group-hover:text-blue-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none transition-colors" />
                    <input
                      type="time"
                      value={endTime}
                      onChange={(e) => setEndTime(e.target.value)}
                      className="w-full h-11 border border-gray-200 rounded-xl pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-gray-50/50"
                    />
                  </div>
                </div>

                <div className="flex items-end">
                  <button
                    onClick={handleAddExam}
                    className="w-full h-11 bg-gray-900 text-white rounded-xl hover:bg-gray-800 font-medium transition-all shadow-lg shadow-gray-900/10 flex items-center justify-center gap-2"
                  >
                    <Plus className="w-4 h-4" /> Add Exam
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Timetable View */}
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="w-10 h-10 animate-spin text-blue-500 mb-4" />
              <p className="text-gray-500 font-medium">Loading schedule...</p>
            </div>
          ) : (
            <ExamTimetableTable timetable={timetable} onDelete={handleDeleteExam} isEdit={mode === "EDIT"} />
          )}
        </div>
      )}

      {!searched && (
        <div className="flex flex-col items-center justify-center py-20 text-center border-2 border-dashed border-gray-200 rounded-3xl bg-gray-50/50">
          <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center mb-4">
            <Calendar className="w-8 h-8 text-blue-500" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">No Class Selected</h3>
          <p className="text-gray-500 mt-2 max-w-sm">Please select a class and section above to view or manage the examination schedule.</p>
        </div>
      )}
    </div>
  );
}

/* ================= TABLE COMPONENT ================= */

function ExamTimetableTable({ timetable, onDelete, isEdit = false }) {
  if (timetable.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
        <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-4">
          <Calendar className="w-8 h-8 text-orange-500" />
        </div>
        <h3 className="text-lg font-bold text-gray-900">No Exams Scheduled</h3>
        <p className="text-gray-500 mt-1">There are no exams scheduled for this class yet.</p>
      </div>
    );
  }

  // Format time util
  const formatTime = (timeStr) => {
    if (!timeStr) return "";
    const [hours, minutes] = timeStr.split(':');
    const h = parseInt(hours, 10);
    const m = parseInt(minutes, 10);
    const ampm = h >= 12 ? 'PM' : 'AM';
    const h12 = h % 12 || 12;
    return `${h12}:${m < 10 ? '0' + m : m} ${ampm}`;
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
        <h3 className="font-bold text-gray-900">Exam Schedule</h3>
        <span className="text-xs font-medium px-2.5 py-1 bg-blue-100 text-blue-700 rounded-full">
          {timetable.length} Exams
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 text-xs uppercase font-semibold text-gray-500 tracking-wider">
            <tr>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Subject</th>
              <th className="px-6 py-4">Time Slot</th>
              <th className="px-6 py-4">Duration</th>
              {isEdit && <th className="px-6 py-4 text-right">Actions</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {timetable.map((exam) => {
              // Calculate duration approx
              let durationStr = "";
              if (exam.startTime && exam.endTime) {
                const start = new Date(`2000-01-01T${exam.startTime}`);
                const end = new Date(`2000-01-01T${exam.endTime}`);
                const diff = (end - start) / (1000 * 60); // minutes
                const hrs = Math.floor(diff / 60);
                const mins = diff % 60;
                durationStr = `${hrs}h ${mins > 0 ? mins + 'm' : ''}`;
              }

              return (
                <tr key={exam._id || exam.id} className="hover:bg-blue-50/50 transition-colors group">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex flex-col items-center justify-center flex-shrink-0 font-bold border border-indigo-100">
                        <span className="text-[10px] uppercase leading-none">{new Date(exam.date).toLocaleDateString(undefined, { month: 'short' })}</span>
                        <span className="text-lg leading-none">{new Date(exam.date).getDate()}</span>
                      </div>
                      <span className="font-medium text-gray-600">
                        {new Date(exam.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric' })}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-semibold text-gray-900">
                    {exam.subject}
                  </td>
                  <td className="px-6 py-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-gray-100 rounded-lg text-gray-700 font-medium">
                      <Clock className="w-3.5 h-3.5" />
                      {formatTime(exam.startTime)} - {formatTime(exam.endTime)}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-500 font-medium">
                    {durationStr}
                  </td>
                  {isEdit && (
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => onDelete(exam._id)}
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
                        title="Delete Exam"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
