import apiClient from "../lib/apiClient";

// Add Inventory Item
export const addInventoryItem = async (inventoryData) => {
  try {
    const response = await apiClient.post(`/inventory/add`, inventoryData);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// Get All Inventory Items
export const getInventoryItems = async () => {
  try {
    const response = await apiClient.get(`/inventory/all`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// Update Inventory Item
export const updateInventoryItem = async (id, updates) => {
  try {
    const response = await apiClient.put(`/inventory/update/${id}`, updates);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// Delete Inventory Item
export const deleteInventoryItem = async (id) => {
  try {
    const response = await apiClient.delete(`/inventory/delete/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
