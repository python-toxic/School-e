import apiClient from "../lib/apiClient";

export const getTransports = async () => {
  const res = await apiClient.get("/transport");
  return res.data;
};

export const createTransport = async (data) => {
  const res = await apiClient.post("/transport", data);
  return res.data;
};

export const updateTransport = async (id, data) => {
  const res = await apiClient.put(`/transport/${id}`, data);
  return res.data;
};

export const deleteTransport = async (id) => {
  const res = await apiClient.delete(`/transport/${id}`);
  return res.data;
};
