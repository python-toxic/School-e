import { useEffect, useState } from "react";
import { Select, SelectItem } from "../../components/ui/Select.jsx";
import { useAcademicsService } from "../../hooks/useRoleServices.js";
import WeeklyTimetable from "../../components/Academics/WeeklyTimetable.jsx";
import { useUser } from "../../context/UserContext.jsx";
import apiClient from "../../lib/apiClient";

export default function TeacherAcademics() {
  const academicsService = useAcademicsService();

  const [timetable, setTimetable] = useState([]);
  const { user } = useUser();
  const [classes, setClasses] = useState([]);
  const [selectedClassId, setSelectedClassId] = useState("");

  // Dropdown states
  const [view, setView] = useState("TIMETABLE");
  const [day, setDay] = useState("ALL");
  const [classFilter, setClassFilter] = useState("ALL");

  useEffect(() => {
    const load = async () => {
      try {
        // load classes assigned to this teacher and pick the first
        const res = await apiClient.get('/classes');
        const all = Array.isArray(res.data) ? res.data : (res.data && res.data.data ? res.data.data : []);
        const my = all.filter(c => c.classTeacher && user && c.classTeacher.name === user.name);
        setClasses(my);
        if (my.length > 0) setSelectedClassId(my[0]._id);
      } catch (e) {
        console.error('Failed to load classes for teacher', e);
      }
    };
    load();
  }, [user]);

  useEffect(() => {
    if (!selectedClassId) return setTimetable([]);
    academicsService.getTimetable(selectedClassId).then(setTimetable).catch(err => { console.error(err); setTimetable([]); });
  }, [selectedClassId]);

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
          <Select value={selectedClassId || "ALL"} onValueChange={(val) => { setSelectedClassId(val === 'ALL' ? '' : val); }}>
            <SelectItem value="ALL">All Classes</SelectItem>
            {classes.map(c => (
              <SelectItem key={c._id} value={c._id}>{`Class ${c.name} - ${c.section}`}</SelectItem>
            ))}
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
