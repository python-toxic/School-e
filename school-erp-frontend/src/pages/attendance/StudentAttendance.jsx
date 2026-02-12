import { useState, useEffect } from "react";
import { getStudentAttendance } from "../../services/Students/attendance.service.js";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { Calendar, CheckCircle, XCircle, AlertCircle, Clock } from "lucide-react";

export default function StudentAttendance() {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [records, setRecords] = useState([]);
  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(false);

  // Set default current month on mount
  useEffect(() => {
    const now = new Date();
    const firstDay = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split('T')[0];
    const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0).toISOString().split('T')[0];
    setFromDate(firstDay);
    setToDate(lastDay);
  }, []);

  useEffect(() => {
    if (fromDate && toDate) {
      fetchAttendance();
    }
  }, [fromDate, toDate]);

  const fetchAttendance = async () => {
    try {
      setLoading(true);
      const data = await getStudentAttendance(fromDate, toDate);
      setRecords(data.records || []);
      setStats(data.stats || []);
    } catch (error) {
      console.error("Failed to fetch attendance:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status.toLowerCase()) {
      case 'present': return <CheckCircle className="w-5 h-5 text-emerald-500" />;
      case 'absent': return <XCircle className="w-5 h-5 text-red-500" />;
      case 'late': return <Clock className="w-5 h-5 text-amber-500" />;
      case 'half-day': return <AlertCircle className="w-5 h-5 text-blue-500" />;
      default: return <div className="w-5 h-5 rounded-full bg-gray-200" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'present': return 'text-emerald-700 bg-emerald-50';
      case 'absent': return 'text-red-700 bg-red-50';
      case 'late': return 'text-amber-700 bg-amber-50';
      case 'half-day': return 'text-blue-700 bg-blue-50';
      default: return 'text-gray-700 bg-gray-50';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-6">
        {/* Filters Card */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex-1">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-blue-600" />
            Filter Attendance
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">From Date</label>
              <input
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">To Date</label>
              <input
                type="date"
                value={toDate}
                min={fromDate}
                onChange={(e) => setToDate(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              />
            </div>
          </div>
        </div>

        {/* Chart Card */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex-1 min-h-[300px] flex flex-col items-center justify-center">
          <h2 className="text-lg font-semibold text-gray-800 mb-2 w-full text-left">Overview</h2>
          {loading ? (
            <div className="animate-pulse w-48 h-48 bg-gray-100 rounded-full"></div>
          ) : stats.length > 0 ? (
            <div className="w-full h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stats}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {stats.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend verticalAlign="bottom" height={36} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <p className="text-gray-500">No data for selected range</p>
          )}
        </div>
      </div>

      {/* Records Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800">Attendance Records</h2>
        </div>

        {loading ? (
          <div className="p-8 text-center text-gray-500">Loading records...</div>
        ) : records.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-gray-50/50 text-gray-600 text-sm uppercase tracking-wider">
                <tr>
                  <th className="p-4 font-medium">Date</th>
                  <th className="p-4 font-medium">Day</th>
                  <th className="p-4 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {records.map((rec) => {
                  const dateObj = new Date(rec.date);
                  return (
                    <tr key={rec._id} className="hover:bg-gray-50/50 transition">
                      <td className="p-4 font-medium text-gray-900">
                        {dateObj.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                      </td>
                      <td className="p-4 text-gray-500">
                        {dateObj.toLocaleDateString('en-US', { weekday: 'long' })}
                      </td>
                      <td className="p-4">
                        <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(rec.status)}`}>
                          {getStatusIcon(rec.status)}
                          {rec.status}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-8 text-center text-gray-500">
            No attendance records found for this period.
          </div>
        )}
      </div>
    </div>
  );
}
