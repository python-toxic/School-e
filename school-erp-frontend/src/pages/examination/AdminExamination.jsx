import { useState } from "react";
import { Select, SelectItem } from "../../components/ui/Select.jsx";
import examTimetableData from "../../data/Admin/examTimetable.data.js";
import AddBookModal from "../../components/library/AddBookModal.jsx";

export default function AdminExamination() {
  const [mode, setMode] = useState("VIEW");
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedSection, setSelectedSection] = useState("");
  const [searched, setSearched] = useState(false);

  const [timetable, setTimetable] = useState(examTimetableData);

  // form state (EDIT mode)
  const [subject, setSubject] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [duration, setDuration] = useState("");

  const handleSearch = () => {
    setSearched(true);
  };

  const handleEdit = () => {
  setSearched(true);
};


  const handleAddExam = () => {
    if (!subject || !date || !time || !duration) return;

    const newExam = {
      id: Date.now(),
      class: selectedClass,
      section: selectedSection,
      subject,
      date,
      time,
      duration,
    };

    setTimetable([...timetable, newExam]);

    // reset form
    setSubject("");
    setDate("");
    setTime("");
    setDuration("");
  };

  const showContent = selectedClass && selectedSection && searched;

  const filteredTimetable = showContent
    ? timetable.filter(
        (exam) =>
          exam.class === selectedClass &&
          exam.section === selectedSection
      )
    : [];

  return (
    <div className="p-6 w-full space-y-6">
      <h1 className="text-2xl font-bold">
        Examination Management
      </h1>

      {/* Toolbar */}
      <div className="bg-white rounded-2xl shadow p-4">
        <div className="flex flex-wrap items-center gap-4">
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

          <div className="w-[200px] ml-auto">
            <Select value={mode} onValueChange={setMode}>
              <SelectItem value="VIEW">View Timetable</SelectItem>
              <SelectItem value="EDIT">Edit Timetable</SelectItem>
            </Select>
          </div>

          {/* Action Button */}
{mode === "VIEW" ? (
  <button
    onClick={handleSearch}
    disabled={!selectedClass || !selectedSection}
    className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
  >
    View
  </button>
) : (
  <button
    onClick={handleEdit}
    disabled={!selectedClass || !selectedSection}
    className="px-5 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
  >
    Edit Mode
  </button>
)}



        </div>
      </div>

      {/* ================= VIEW MODE ================= */}
      {mode === "VIEW" && showContent && (
        <ExamTimetableTable timetable={filteredTimetable} />
      )}

      {/* ================= EDIT MODE ================= */}
      {mode === "EDIT" && showContent && (
        <div className="space-y-6">
          {/* Add Exam */}
          <div className="bg-white rounded-2xl shadow p-4">
            <h2 className="font-semibold mb-3">
              Add Exam
            </h2>

            <div className="flex flex-wrap gap-4">
              <input
                placeholder="Subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="border rounded px-3 py-2"
              />

              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="border rounded px-3 py-2"
              />

              <input
                placeholder="Time (10:00 - 1:00)"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="border rounded px-3 py-2"
              />

              <input
                placeholder="Duration"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="border rounded px-3 py-2"
              />

              <button
                onClick={handleAddExam}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
              >
                Add Exam
              </button>
            </div>
          </div>

          {/* Existing Timetable */}
          <ExamTimetableTable timetable={filteredTimetable} />
        </div>
      )}
    </div>
  );
}

/* ================= TABLE COMPONENT ================= */

function ExamTimetableTable({ timetable }) {
  if (timetable.length === 0) {
    return (
      <div className="bg-white rounded-xl p-6 text-center text-gray-500">
        No exam timetable found
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-gray-100 text-left">
          <tr>
            <th className="p-3">Date</th>
            <th className="p-3">Subject</th>
            <th className="p-3">Time</th>
            <th className="p-3">Duration</th>
          </tr>
        </thead>
        <tbody>
          {timetable.map((exam) => (
            <tr key={exam.id} className="border-t">
              <td className="p-3">
                {new Date(exam.date).toLocaleDateString()}
              </td>
              <td className="p-3 font-medium">
                {exam.subject}
              </td>
              <td className="p-3">{exam.time}</td>
              <td className="p-3">{exam.duration}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
