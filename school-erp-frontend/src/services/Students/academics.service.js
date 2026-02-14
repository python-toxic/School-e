export const getSubjects = async () => {
    // Placeholder for now, or fetch from backend if available
    return [];
};

export const getTimetable = async () => {
  // Use apiClient so cookies are sent
  const apiClient = (await import('../../lib/apiClient')).default;
  const response = await apiClient.get(`/timetable/student`);
  return response.data;
};
