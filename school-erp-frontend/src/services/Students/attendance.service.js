import apiClient from "../../lib/apiClient";

export const getStudentAttendance = async (startDate, endDate) => {
  const res = await apiClient.get(`/attendance/my-attendance`, { params: { startDate, endDate } });
  return res.data;
};