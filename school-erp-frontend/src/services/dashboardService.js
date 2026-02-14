import apiClient from '../lib/apiClient';

export const getDashboardStats = async () => {
  const response = await apiClient.get(`/dashboard/stats`);
  return response.data;
};

export const getStudentDashboardStats = async () => {
  const response = await apiClient.get(`/dashboard/student`);
  return response.data;
};
