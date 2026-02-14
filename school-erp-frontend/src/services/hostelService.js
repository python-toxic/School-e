import apiClient from "../lib/apiClient";

export const getHostels = async () => {
  const res = await apiClient.get(`/hostel`);
  return res.data;
};

export const createHostel = async (data) => {
  const res = await apiClient.post(`/hostel`, data);
  return res.data;
};

export const updateHostel = async (id, data) => {
  const res = await apiClient.put(`/hostel/${id}`, data);
  return res.data;
};

export const addRoom = async (hostelId, data) => {
  const res = await apiClient.post(`/hostel/${hostelId}/rooms`, data);
  return res.data;
};

export const updateRoom = async (hostelId, roomId, data) => {
  const res = await apiClient.put(`/hostel/${hostelId}/rooms/${roomId}`, data);
  return res.data;
};

export const deleteHostel = async (id) => {
  const res = await apiClient.delete(`/hostel/${id}`);
  return res.data;
};
