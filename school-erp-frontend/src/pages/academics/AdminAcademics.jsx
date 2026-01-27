import { useState } from "react";
import { Select,SelectItem } from "../../components/ui/Select.jsx";
import AdminAcademicsControls from "../../components/Academics/AdminAcademicsControls.jsx";
import AdminTimetableEditor from "../../components/Academics/AdminTimetableEditor.jsx";
import WeeklyTimetable from "../../components/Academics/WeeklyTimetable.jsx";

export default function AdminAcademics() {
  const [timetable, setTimetable] = useState([]);
  const [mode, setMode] = useState("VIEW"); // VIEW | EDIT

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Academics</h2>

      {/* Mode Toggle */}
      <div className="flex gap-2">
        <Select
            value={mode}
            onValueChange={setMode}
            >
                <SelectItem value="VIEW">View Timetable</SelectItem>
                <SelectItem value="EDIT">Design Timetable</SelectItem>
            </Select>
       
      </div>

      {/* View Mode */}
      {mode === "VIEW" && (
        <>
          <AdminAcademicsControls setTimetable={setTimetable} />

          {timetable.length > 0 && (
            <WeeklyTimetable timetable={timetable} mode="admin" />
          )}
        </>
      )}

      {/* Edit Mode */}
      {mode === "EDIT" && <AdminTimetableEditor />}
    </div>
  );
}
