import apiClient from "../lib/apiClient";

export const createNotice = async (noticeData) => {
  const res = await apiClient.post(`/notices`, noticeData);
  return res.data;
};

export const getNotices = async () => {
  const res = await apiClient.get(`/notices`);
  return res.data;
};

export const deleteNotice = async (id) => {
  const res = await apiClient.delete(`/notices/${id}`);
  return res.data;
};
