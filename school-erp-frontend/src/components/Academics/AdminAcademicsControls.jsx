import { useState, useEffect } from "react";
import { useAcademicsService } from "../../hooks/useRoleServices.js";
import WeeklyTimetable from "./WeeklyTimetable";
import { Select,SelectItem } from "../ui/Select.jsx";


export default function AdminAcademicsControls({ setTimetable }) {
  const academicsService = useAcademicsService();

  const [mode, setMode] = useState("CLASS");
  const [options, setOptions] = useState([]);
  const [selected, setSelected] = useState("");

  useEffect(() => {
    if (mode === "CLASS") {
      academicsService.getClasses().then(setOptions);
    } else {
      academicsService.getTeachers().then(setOptions);
    }
  }, [mode]);

  const handleSearch = () => {
    if (mode === "CLASS") {
      academicsService.getClassTimetable(selected).then(setTimetable);
    } else {
      academicsService.getTeacherTimetable(selected).then(setTimetable);
    }
  };

  return (
    <div className="flex items-center gap-4">
      <div className="w-48">
        <Select value={mode} onValueChange={setMode}>
          <SelectItem value="CLASS">Class Timetable</SelectItem>
          <SelectItem value="TEACHER">Teacher Timetable</SelectItem>
        </Select>
      </div>

      <select
        value={selected}
        onChange={(e) => setSelected(e.target.value)}
        className="border rounded p-2"
      >
        <option value="">Select</option>
        {options.map((opt) => (
          <option key={opt.id} value={opt.id}>
            {opt.name}
          </option>
        ))}
      </select>

      <button
        onClick={handleSearch}
        className="px-4 py-2 bg-blue-600 text-white rounded ml-auto"
      >
        Search
      </button>
    </div>
  );
}
