const PERIODS = [
  "09:00 - 09:45",
  "09:50 - 10:35",
  "10:40 - 11:25",
  "11:30 - 12:15",
  "12:15 - 13:00",
  "13:00 - 13:45",
  "13:50 - 14:35",
  "14:40 - 15:25",
];

const getToday = () =>
  new Date().toLocaleDateString("en-US", { weekday: "long" });

export default function WeeklyTimetable({ timetable, mode = "student" }) {
  const today = getToday();

  // Helper to get period data safely
  const getPeriodData = (dayPeriods, index) => {
    // Find period by index or number matching logic
    // Assuming periods are stored in order or rely on index
    // Since current save logic preserves array index order matching constants.
    return dayPeriods[index] || {};
  };

  return (
    <div className="overflow-x-auto rounded-3xl border border-gray-100 bg-white shadow-sm">
      <table className="w-full text-sm border-collapse min-w-[1000px]">
        <thead>
          <tr className="bg-gray-50/50">
            <th className="p-4 text-left font-semibold text-gray-600 border-b sticky left-0 bg-gray-50/50 w-32">Day</th>
            {PERIODS.map((p, i) => (
              <th key={p} className="p-4 text-center border-b font-medium text-gray-500">
                <div className="flex flex-col">
                  <span className="text-gray-900 font-bold">P{i + 1}</span>
                  <span className="text-xs">{p}</span>
                </div>
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-50">
          {timetable.map((day) => {
            const isToday = day.day === today;

            return (
              <tr
                key={day.day}
                className={`transition-colors ${isToday ? "bg-blue-50/30" : "hover:bg-gray-50/30"
                  }`}
              >
                <td className="p-4 font-bold text-gray-800 border-r sticky left-0 bg-white group-hover:bg-gray-50/30">
                  <div className="flex items-center gap-2">
                    {day.day}
                    {isToday && (
                      <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                    )}
                  </div>
                </td>

                {PERIODS.map((_, idx) => {
                  const period = getPeriodData(day.periods, idx);
                  const isFree = !period.subject || period.subject === "Free";
                  const isLunch = idx === 4; // Assuming 5th period is lunch based on times

                  if (isLunch && isFree) {
                    // Maybe show lunch specifically? Or just Free
                    // Use just free for now
                  }

                  return (
                    <td key={idx} className="p-2 text-center border-r last:border-r-0">
                      {isFree ? (
                        index === 4 ? (
                          <div className="rounded-lg bg-orange-50 text-orange-400 py-3 text-xs font-medium border border-orange-100/50">
                            Lunch Break
                          </div>
                        ) : (
                          <div className="rounded-lg bg-gray-50 text-gray-400 py-3 text-xs font-medium border border-gray-100 group-hover:border-gray-200">
                            -
                          </div>
                        )
                      ) : (
                        <div className="rounded-xl bg-white border border-blue-100 p-2 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group/card">
                          <div className="absolute top-0 left-0 w-1 h-full bg-blue-500 rounded-l"></div>
                          <div className="font-bold text-gray-800 text-sm mb-0.5">{period.subject}</div>

                          {/* Show Teacher Name if not in teacher mode (teachers know themselves) */}
                          {mode !== "teacher" && (
                            <div className="text-xs text-gray-500 truncate flex items-center justify-center gap-1">
                              <span className="opacity-0 group-hover/card:opacity-100 transition-opacity">by</span>
                              {period.teacher?.name || period.teacher || "Staff"}
                            </div>
                          )}

                          {mode === "teacher" && (
                            <div className="text-xs text-blue-600 font-medium">
                              Class {period.class}
                            </div>
                          )}
                        </div>
                      )}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
