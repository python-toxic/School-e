import axios from 'axios';

const API_URL = 'http://localhost:5000/api/dashboard';

export const getDashboardStats = async () => {
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;
  const token = user?.token;

  if (!token) {
    throw new Error("No authentication token found");
  }

  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await axios.get(`${API_URL}/stats`, config);
  return response.data;
};

export const getStudentDashboardStats = async () => {
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;
  const token = user?.token;

  if (!token) throw new Error("No authentication token found");

  const config = {
      headers: { Authorization: `Bearer ${token}` }
  };
  const response = await axios.get(`${API_URL}/student`, config);
  return response.data;
};
