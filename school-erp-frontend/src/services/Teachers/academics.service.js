import apiClient from "../../lib/apiClient";

// Fetch timetable for a class id from backend
export const getTimetable = async (classId) => {
  if (!classId) return [];
  const res = await apiClient.get(`/timetable/class/${classId}`);
  // backend returns entries array
  return res.data || [];
};
