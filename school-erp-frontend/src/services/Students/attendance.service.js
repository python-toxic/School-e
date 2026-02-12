import axios from "axios";

const API_URL = "http://localhost:5000/api/attendance";

const getAuthToken = () => {
  const userStr = localStorage.getItem("user");
  const user = userStr ? JSON.parse(userStr) : null;
  return user?.token;
};

export const getStudentAttendance = async (startDate, endDate) => {
  const token = getAuthToken();
  if (!token) throw new Error("No authentication token found");

  const config = {
    headers: { Authorization: `Bearer ${token}` },
    params: { startDate, endDate }
  };

  const response = await axios.get(`${API_URL}/my-attendance`, config);
  return response.data;
};