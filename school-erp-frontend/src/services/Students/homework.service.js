import axios from "axios";

const API_URL = "http://localhost:5000/api/homework";

const getAuthToken = () => {
  const userStr = localStorage.getItem("user");
  const user = userStr ? JSON.parse(userStr) : null;
  return user?.token;
};

export const getStudentHomework = async () => {
  const token = getAuthToken();
  if (!token) throw new Error("No authentication token found");

  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };

  const response = await axios.get(`${API_URL}/student`, config);
  return response.data;
};

export const markHomeworkComplete = async (homeworkId) => {
  const token = getAuthToken();
  if (!token) throw new Error("No authentication token found");

  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };

  const response = await axios.post(`${API_URL}/${homeworkId}/complete`, {}, config);
  return response.data;
};
