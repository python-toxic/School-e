import { useState, useEffect } from "react";
import NoticeCard from "../../layouts/cards/NoticeCard.jsx";
import LectureCard from "../../layouts/cards/LectureCard.jsx";
import SocialConnectCard from "../../layouts/cards/SocialConnectCard.jsx";
import ExamCard from "../../layouts/cards/ExamCard.jsx";
import { getStudentDashboardStats } from "../../services/dashboardService";

import { useUser } from "../../context/UserContext.jsx";
import { Calendar } from "lucide-react";

export default function StudentDashboard() {
  const { user } = useUser();
  const [data, setData] = useState({
    notices: [],
    lectures: [],
    exams: [],
    social: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getStudentDashboardStats();
        setData(isValidData(result) ? result : { notices: [], lectures: [], exams: [], social: [] });
      } catch (error) {
        console.error("Failed to load student dashboard:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Helper to ensure data structure
  const isValidData = (d) => d && (d.notices || d.lectures || d.exams || d.social);

  if (loading) return (
    <div className="flex items-center justify-center min-h-[500px]">
      <div className="text-center space-y-3">
        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
        <p className="text-gray-500 font-medium animate-pulse">Loading your dashboard...</p>
      </div>
    </div>
  );

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
            Welcome back, {data.name || user?.identifier || "Student"}! 👋
          </h1>
          <p className="text-gray-500 mt-2 text-lg">
            Here's what's happening in your class today.
          </p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl shadow-sm border border-gray-100 text-gray-600 font-medium">
          <Calendar className="w-4 h-4 text-blue-600" />
          <span>{new Date().toLocaleDateString("en-US", { weekday: 'long', padding: 'white', month: 'long', day: 'numeric' })}</span>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <NoticeCard notices={data.notices || []} />
        <LectureCard lectures={data.lectures || []} />
        <SocialConnectCard people={data.social || []} />
        <ExamCard exams={data.exams || []} />
      </div>
    </div>
  );
}
