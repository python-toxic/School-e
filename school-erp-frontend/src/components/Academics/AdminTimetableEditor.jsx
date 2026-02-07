import { useEffect, useState } from "react";
import { useUser } from "../../context/UserContext.jsx";

const PERIODS = [
  "09:00 - 09:45",
  "09:50 - 10:35",
  "10:40 - 11:25",
  "11:30 - 12:15",
  "12:15 - 13:00", // Lunch Break usually
  "13:00 - 13:45",
  "13:50 - 14:35",
  "14:40 - 15:25",
];

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export default function AdminTimetableEditor() {
  const { user } = useUser();

  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [selectedClass, setSelectedClass] = useState("");
  const [timetable, setTimetable] = useState({});
  const [loading, setLoading] = useState(false);
  const [initialized, setInitialized] = useState(false);

  // Load dropdown data
  useEffect(() => {
    fetchOptions();
  }, []);

  const fetchOptions = async () => {
    try {
      // Classes
      const resClasses = await fetch("http://localhost:5000/api/classes", {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      if (resClasses.ok) setClasses(await resClasses.json());

      // Teachers
      const resTeachers = await fetch("http://localhost:5000/api/teachers", {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      if (resTeachers.ok) setTeachers(await resTeachers.json());

      // Subjects
      setSubjects([
        { _id: "Math", name: "Mathematics" },
        { _id: "Sci", name: "Science" },
        { _id: "Eng", name: "English" },
        { _id: "Hin", name: "Hindi" },
        { _id: "Soc", name: "Social Studies" },
        { _id: "Comp", name: "Computer Science" },
        { _id: "Art", name: "Art" },
        { _id: "Music", name: "Music" },
        { _id: "PE", name: "Physical Education" },
        { _id: "Lib", name: "Library" },
        { _id: "Free", name: "Free" }
      ]);
      setInitialized(true);

    } catch (e) {
      console.error(e);
    }
  };

  // Load existing timetable when class changes
  useEffect(() => {
    if (!selectedClass) {
      setTimetable({});
      return;
    }

    // 1. Initialize empty structure immediately so grid renders
    const initialMap = {};
    DAYS.forEach((day) => {
      initialMap[day] = PERIODS.map((time, idx) => ({
        periodNumber: idx + 1,
        startTime: time.split(" - ")[0],
        endTime: time.split(" - ")[1],
        subject: "",
        teacher: "",
      }));
    });
    setTimetable(initialMap);

    const fetchTimetable = async () => {
      setLoading(true);
      try {
        const res = await fetch(`http://localhost:5000/api/timetable/class/${selectedClass}`, {
          headers: { Authorization: `Bearer ${user.token}` },
        });
        if (res.ok) {
          const data = await res.json();
          // Merge fetched data into the existing initialMap structure
          const updatedMap = { ...initialMap };

          data.forEach(dayEntry => {
            if (updatedMap[dayEntry.day]) {
              dayEntry.periods.forEach(p => {
                // Find the period by number or index. Assuming periodNumber is 1-based index
                if (p.periodNumber && p.periodNumber <= PERIODS.length) {
                  const idx = p.periodNumber - 1;
                  updatedMap[dayEntry.day][idx] = {
                    ...updatedMap[dayEntry.day][idx],
                    subject: p.subject,
                    teacher: p.teacher?._id || p.teacher || "", // Handle populated teacher object or ID
                  };
                }
              });
            }
          });

          setTimetable(updatedMap);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };

    fetchTimetable();
  }, [selectedClass, user.token]);


  const updateCell = (day, periodIndex, field, value) => {
    setTimetable((prev) => ({
      ...prev,
      [day]: prev[day].map((p, i) =>
        i === periodIndex ? { ...p, [field]: value } : p
      ),
    }));
  };

  const handleSave = async () => {
    if (!selectedClass) return;
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/timetable", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user.token}`
        },
        body: JSON.stringify({
          classId: selectedClass,
          timetableData: timetable
        })
      });

      if (res.ok) {
        alert("Timetable saved successfully!");
      } else {
        const err = await res.json();
        alert("Failed to save: " + err.message);
      }
    } catch (e) {
      console.error(e);
      alert("Error saving timetable");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="border border-gray-200 rounded-2xl p-6 space-y-6 bg-white shadow-sm">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-bold text-gray-800">Design Timetable</h3>
        {loading && <span className="text-sm text-blue-600 animate-pulse">Loading...</span>}
      </div>

      {/* Class Selector */}
      <div className="w-full max-w-xs">
        <label className="block text-sm font-medium text-gray-700 mb-1">Select Class</label>
        {initialized && classes.length === 0 ? (
          <div className="p-3 bg-yellow-50 text-yellow-700 text-sm rounded-lg border border-yellow-100">
            No classes found. Please go to "Class Management" tab and create a class first.
          </div>
        ) : (
          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="w-full h-11 rounded-xl border border-gray-200 bg-gray-50 px-4 text-sm outline-none focus:ring-2 focus:ring-blue-500/20"
          >
            <option value="">-- Start by selecting a class --</option>
            {classes.map((cls) => (
              <option key={cls._id} value={cls._id}>
                Class {cls.name} - {cls.section}
              </option>
            ))}
          </select>
        )}
      </div>

      {!selectedClass && initialized && classes.length > 0 && (
        <div className="flex flex-col items-center justify-center py-12 text-gray-400 border-2 border-dashed border-gray-100 rounded-xl bg-gray-50/50">
          <p>Select a class above to begin designing the timetable.</p>
        </div>
      )}

      {/* Editable Grid */}
      {selectedClass && (
        <div className="overflow-x-auto rounded-xl border border-gray-200">
          <table className="w-full text-sm border-collapse">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-4 text-left font-semibold text-gray-600 border-b w-32 sticky left-0 bg-gray-50">Day</th>
                {PERIODS.map((p, i) => (
                  <th key={p} className="p-4 text-center font-semibold text-gray-600 border-b min-w-[180px]">
                    <div className="flex flex-col">
                      <span>Period {i + 1}</span>
                      <span className="text-xs text-gray-400 font-normal">{p}</span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {DAYS.map((day) => (
                <tr key={day} className="hover:bg-gray-50/50">
                  <td className="p-4 font-bold text-gray-800 border-r bg-white sticky left-0">{day}</td>

                  {timetable[day]?.map((cell, idx) => (
                    <td key={idx} className="p-2 border-r last:border-r-0">
                      <div className="space-y-2">
                        {/* Subject */}
                        <select
                          value={cell.subject}
                          onChange={(e) =>
                            updateCell(day, idx, "subject", e.target.value)
                          }
                          className="w-full p-2 border border-gray-200 rounded-lg text-xs focus:ring-2 focus:ring-blue-500/10 outline-none"
                        >
                          <option value="">- Subject -</option>
                          {subjects.map((s) => (
                            <option key={s._id} value={s.name}>
                              {s.name}
                            </option>
                          ))}
                        </select>

                        {/* Teacher */}
                        <select
                          value={cell.teacher}
                          onChange={(e) =>
                            updateCell(day, idx, "teacher", e.target.value)
                          }
                          className="w-full p-2 border border-gray-200 rounded-lg text-xs focus:ring-2 focus:ring-blue-500/10 outline-none"
                        >
                          <option value="">- Teacher -</option>
                          {teachers.map((t) => (
                            <option key={t._id} value={t._id}>
                              {t.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Save Button */}
      {selectedClass && (
        <div className="flex justify-end pt-4">
          <button
            onClick={handleSave}
            disabled={loading}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl font-medium shadow-lg shadow-blue-600/20 hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-600/30 transition-all active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? "Saving Changes..." : "Save Timetable Changes"}
          </button>
        </div>
      )}
    </div>
  );
}
