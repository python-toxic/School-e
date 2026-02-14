import apiClient from "../lib/apiClient";

export const getBooks = async () => {
  const res = await apiClient.get(`/library/books`);
  return res.data;
};

export const createBook = async (bookData) => {
  const res = await apiClient.post(`/library/books`, bookData);
  return res.data;
};

export const updateBook = async (id, bookData) => {
  const res = await apiClient.put(`/library/books/${id}`, bookData);
  return res.data;
};

export const deleteBook = async (id) => {
  const res = await apiClient.delete(`/library/books/${id}`);
  return res.data;
};

export const getTransactions = async () => {
  const res = await apiClient.get(`/library/transactions`);
  return res.data;
};

export const updateTransactionStatus = async (id, status) => {
  const res = await apiClient.put(`/library/transactions/${id}`, { status });
  return res.data;
};
