import apiClient from "../../lib/apiClient";

export const getStudentHomework = async () => {
  const response = await apiClient.get(`/homework/student`);
  return response.data;
};

export const markHomeworkComplete = async (homeworkId) => {
  const response = await apiClient.post(`/homework/${homeworkId}/complete`);
  return response.data;
};
