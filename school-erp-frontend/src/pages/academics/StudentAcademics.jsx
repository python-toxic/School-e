import { useEffect, useState } from "react";
import { useAcademicsService } from "../../hooks/useRoleServices.js";
import WeeklyTimetable from "../../components/Academics/WeeklyTimetable.jsx";

export default function StudentAcademics() {
  const academicsService = useAcademicsService();
  const [timetable, setTimetable] = useState([]);

  useEffect(() => {
    academicsService.getTimetable().then(setTimetable);
  }, []);

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Academics</h2>

      {timetable.length > 0 ? (
        <WeeklyTimetable timetable={timetable} mode="student" />
      ) : (
        <p className="text-gray-500">No timetable available</p>
      )}
    </div>
  );
}
