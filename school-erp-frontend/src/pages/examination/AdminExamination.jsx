import { useState, useEffect } from "react";
import axios from "axios";
import { Select, SelectItem } from "../../components/ui/Select.jsx";
import { useUser } from "../../context/UserContext.jsx";
import { Loader2, Trash2, Clock } from "lucide-react";

export default function AdminExamination() {
  const { user } = useUser();
  const [mode, setMode] = useState("VIEW");
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedSection, setSelectedSection] = useState("");
  const [searched, setSearched] = useState(false);

  const [timetable, setTimetable] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [subjects, setSubjects] = useState([]); // List of available subjects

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
      // Optional: handle error quietly or show simple toast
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

      // reset form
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
    <div className="p-6 w-full space-y-6 max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold">
        Examination Management
      </h1>

      {/* Toolbar */}
      <div className="bg-white rounded-2xl shadow p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="w-[150px]">
            <Select value={selectedClass} onValueChange={(val) => { setSelectedClass(val); setSearched(false); }}>
              <SelectItem value="9">Class 9</SelectItem>
              <SelectItem value="10">Class 10</SelectItem>
            </Select>
          </div>

          <div className="w-[150px]">
            <Select value={selectedSection} onValueChange={(val) => { setSelectedSection(val); setSearched(false); }}>
              <SelectItem value="A">Section A</SelectItem>
              <SelectItem value="B">Section B</SelectItem>
            </Select>
          </div>

          <div className="w-[200px] ml-auto">
            <Select value={mode} onValueChange={(val) => setMode(val)}>
              <SelectItem value="VIEW">View Timetable</SelectItem>
              <SelectItem value="EDIT">Edit Timetable</SelectItem>
            </Select>
          </div>

          {/* Action Button */}
          {mode === "VIEW" ? (
            <button
              onClick={handleSearch}
              disabled={!selectedClass || !selectedSection}
              className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
            >
              View
            </button>
          ) : (
            <button
              onClick={handleEdit}
              disabled={!selectedClass || !selectedSection}
              className="px-5 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 transition-colors"
            >
              Edit Mode
            </button>
          )}

        </div>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 p-3 rounded-lg border border-red-100">
          {error}
        </div>
      )}

      {/* ================= VIEW MODE ================= */}
      {mode === "VIEW" && showContent && (
        loading ? (
          <div className="flex justify-center p-10"><Loader2 className="w-8 h-8 animate-spin text-blue-500" /></div>
        ) : (
          <ExamTimetableTable timetable={timetable} />
        )
      )}

      {/* ================= EDIT MODE ================= */}
      {mode === "EDIT" && showContent && (
        <div className="space-y-6">
          {/* Add Exam */}
          <div className="bg-white rounded-2xl shadow p-6 border border-gray-100">
            <h2 className="font-semibold mb-4 text-lg">
              Add New Exam Schedule
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
              <div className="md:col-span-1">
                <label className="text-xs font-medium text-gray-500 mb-1 block">Subject</label>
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
                    className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-green-500"
                  />
                )}
              </div>

              <div className="md:col-span-1">
                <label className="text-xs font-medium text-gray-500 mb-1 block">Date</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div className="md:col-span-1">
                <label className="text-xs font-medium text-gray-500 mb-1 block">Start Time</label>
                <div className="relative">
                  <input
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-green-500 appearance-none"
                  />
                  <Clock className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div className="md:col-span-1">
                <label className="text-xs font-medium text-gray-500 mb-1 block">End Time</label>
                <div className="relative">
                  <input
                    type="time"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-green-500 appearance-none"
                  />
                  <Clock className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div className="md:col-span-1">
                <button
                  onClick={handleAddExam}
                  className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium transition-colors shadow-sm"
                >
                  Add Exam
                </button>
              </div>
            </div>
          </div>

          {/* Existing Timetable */}
          {loading ? (
            <div className="flex justify-center p-10"><Loader2 className="w-8 h-8 animate-spin text-green-500" /></div>
          ) : (
            <ExamTimetableTable timetable={timetable} onDelete={handleDeleteExam} isEdit={true} />
          )}
        </div>
      )}
    </div>
  );
}

/* ================= TABLE COMPONENT ================= */

function ExamTimetableTable({ timetable, onDelete, isEdit = false }) {
  if (timetable.length === 0) {
    return (
      <div className="bg-white rounded-xl p-12 text-center text-gray-500 border border-dashed border-gray-200">
        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-3">
          <span className="text-2xl">📅</span>
        </div>
        No exam schedule found for this class.
      </div>
    );
  }

  // Helper to format time strings (HH:mm) into human readable 12h format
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
    <div className="bg-white rounded-2xl shadow overflow-hidden border border-gray-100">
      <table className="w-full text-sm">
        <thead className="bg-gray-50/80 text-left border-b border-gray-100">
          <tr>
            <th className="p-4 font-semibold text-gray-600">Date</th>
            <th className="p-4 font-semibold text-gray-600">Subject</th>
            <th className="p-4 font-semibold text-gray-600">Time</th>
            {isEdit && <th className="p-4 font-semibold text-gray-600 text-right">Actions</th>}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {timetable.map((exam) => (
            <tr key={exam._id || exam.id} className="hover:bg-gray-50 transition-colors">
              <td className="p-4 text-gray-600">
                {new Date(exam.date).toLocaleDateString(undefined, { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })}
              </td>
              <td className="p-4 font-medium text-gray-900">
                {exam.subject}
              </td>
              <td className="p-4 text-gray-600">
                <div className="flex items-center gap-2">
                  <Clock className="w-3 h-3 text-gray-400" />
                  {formatTime(exam.startTime)} - {formatTime(exam.endTime)}
                </div>
              </td>
              {isEdit && (
                <td className="p-4 text-right">
                  <button
                    onClick={() => onDelete(exam._id)}
                    className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete Exam"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
