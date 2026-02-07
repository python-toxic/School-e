import { useState, useEffect } from "react";
import { useUser } from "../../context/UserContext.jsx";
import { Select, SelectItem } from "../ui/Select.jsx";
import { Loader2 } from "lucide-react";

export default function AdminAcademicsControls({ setTimetable }) {
  const { user } = useUser();

  const [mode, setMode] = useState("CLASS"); // Only CLASS for now
  const [options, setOptions] = useState([]);
  const [selected, setSelected] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchOptions();
  }, []);

  const fetchOptions = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/classes", {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      if (res.ok) {
        setOptions(await res.json());
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleSearch = async () => {
    if (!selected) return;
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:5000/api/timetable/class/${selected}`, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setTimetable(data);
      } else {
        setTimetable([]);
      }
    } catch (e) {
      console.error(e);
      setTimetable([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center gap-4 bg-white p-4 rounded-xl border border-gray-200 shadow-sm w-full md:w-auto">
      <div className="flex flex-col">
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">View Mode</label>
        <div className="w-40">
          <Select value={mode} onValueChange={setMode}>
            <SelectItem value="CLASS">Class Timetable</SelectItem>
            {/* <SelectItem value="TEACHER">Teacher Timetable</SelectItem> */}
          </Select>
        </div>
      </div>

      <div className="flex flex-col flex-1 md:flex-none">
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Select Class</label>
        <select
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
          className="h-10 rounded-lg border border-gray-200 bg-gray-50 px-3 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 w-full md:w-48"
        >
          <option value="">Choose Class...</option>
          {options.map((opt) => (
            <option key={opt._id} value={opt._id}>
              Class {opt.name} - {opt.section}
            </option>
          ))}
        </select>
      </div>

      <button
        onClick={handleSearch}
        disabled={loading || !selected}
        className="mt-5 px-6 py-2 bg-blue-600 text-white rounded-lg font-medium shadow-md shadow-blue-600/20 hover:bg-blue-700 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
      >
        {loading && <Loader2 className="w-4 h-4 animate-spin" />}
        View
      </button>
    </div>
  );
}
