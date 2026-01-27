import { useEffect, useState } from "react";
import { Select, SelectItem } from "../../components/ui/Select.jsx";
import { useAcademicsService } from "../../hooks/useRoleServices.js";
import WeeklyTimetable from "../../components/Academics/WeeklyTimetable.jsx";

export default function TeacherAcademics() {
  const academicsService = useAcademicsService();

  const [timetable, setTimetable] = useState([]);

  // Dropdown states
  const [view, setView] = useState("TIMETABLE");
  const [day, setDay] = useState("ALL");
  const [classFilter, setClassFilter] = useState("ALL");

  useEffect(() => {
    academicsService.getTimetable().then(setTimetable);
  }, []);

  return (
    <div className="space-y-4">
      {/* ===== Header Row (Single Line) ===== */}
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xl font-semibold whitespace-nowrap">
          Academics
        </h2>

        {/* View Dropdown */}
        <div className="w-44">
          <Select value={view} onValueChange={setView}>
            <SelectItem value="TIMETABLE">Weekly Timetable</SelectItem>
            <SelectItem value="EXAMS">Exam Schedule</SelectItem>
            <SelectItem value="SYLLABUS">Syllabus</SelectItem>
          </Select>
        </div>

        {/* Day Filter */}
        <div className="w-36">
          <Select value={day} onValueChange={setDay}>
            <SelectItem value="ALL">All Days</SelectItem>
            <SelectItem value="MON">Monday</SelectItem>
            <SelectItem value="TUE">Tuesday</SelectItem>
            <SelectItem value="WED">Wednesday</SelectItem>
            <SelectItem value="THU">Thursday</SelectItem>
            <SelectItem value="FRI">Friday</SelectItem>
          </Select>
        </div>

        {/* Class Filter */}
        <div className="w-36">
          <Select value={classFilter} onValueChange={setClassFilter}>
            <SelectItem value="ALL">All Classes</SelectItem>
            <SelectItem value="9A">Class 9 - A</SelectItem>
            <SelectItem value="9B">Class 9 - B</SelectItem>
            <SelectItem value="10A">Class 10 - A</SelectItem>
          </Select>
        </div>
      </div>

      {/* ===== Content ===== */}
      {view === "TIMETABLE" && timetable.length > 0 && (
        <WeeklyTimetable
          timetable={timetable}
          mode="teacher"
          dayFilter={day}
          classFilter={classFilter}
        />
      )}

      {view !== "TIMETABLE" && (
        <div className="p-6 text-center text-gray-500 bg-white rounded-xl shadow">
          Coming soon 🚧
        </div>
      )}
    </div>
  );
}
