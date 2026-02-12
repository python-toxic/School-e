import axios from "axios";

const API_URL = "http://localhost:5000/api/inventory";

// Add Inventory Item
export const addInventoryItem = async (inventoryData) => {
  try {
    const response = await axios.post(`${API_URL}/add`, inventoryData);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// Get All Inventory Items
export const getInventoryItems = async () => {
  try {
    const response = await axios.get(`${API_URL}/all`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// Update Inventory Item
export const updateInventoryItem = async (id, updates) => {
  try {
    const response = await axios.put(`${API_URL}/update/${id}`, updates);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// Delete Inventory Item
export const deleteInventoryItem = async (id) => {
  try {
    const response = await axios.delete(`${API_URL}/delete/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
