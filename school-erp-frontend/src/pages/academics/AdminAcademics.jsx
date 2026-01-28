import { useState } from "react";
import { Select, SelectItem } from "../../components/ui/Select.jsx";
import AdminAcademicsControls from "../../components/Academics/AdminAcademicsControls.jsx";
import AdminTimetableEditor from "../../components/Academics/AdminTimetableEditor.jsx";
import WeeklyTimetable from "../../components/Academics/WeeklyTimetable.jsx";

export default function AdminAcademics() {
  const [timetable, setTimetable] = useState([]);
  const [mode, setMode] = useState("VIEW");

  return (
    <div className="w-full space-y-6">
      <h2 className="text-xl font-semibold">Academics</h2>

      {/* TOP CONTROLS */}
      <div className="flex flex-wrap items-center gap-4 w-full">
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

      {/* FULL WIDTH TIMETABLE */}
      {mode === "VIEW" && timetable.length > 0 && (
        <WeeklyTimetable timetable={timetable} mode="admin" />
      )}

      {mode === "EDIT" && <AdminTimetableEditor />}
    </div>
  );
}
