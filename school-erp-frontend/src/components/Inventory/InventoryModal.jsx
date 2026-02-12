import { useEffect, useState } from "react";
import { INVENTORY_CATEGORIES } from "../../data/Admin/Inventory.constants.js";

export default function InventoryModal({
  isOpen,
  onClose,
  onSave,
  initialData
}) {
  const isEdit = Boolean(initialData);

  const defaultState = {
    name: "",
    category: "stationery",
    quantity: 0,
    minQuantity: 1
  };

  const [formData, setFormData] = useState(defaultState);

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData(defaultState);
    }
  }, [initialData]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name.includes("quantity") ? Number(value) : value
    }));
  };

  const handleSubmit = () => {
    if (!formData.name.trim()) {
      alert("Item name is required");
      return;
    }
    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-[420px] rounded-lg p-6">
        <h2 className="text-xl font-bold mb-4">
          {isEdit ? "Edit Inventory Item" : "Add Inventory Item"}
        </h2>

        {/* Item Name */}
        <div className="mb-3">
          <label className="block text-sm mb-1">Item Name</label>
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="border p-2 w-full rounded"
          />
        </div>

        {/* Category */}
        <div className="mb-3">
          <label className="block text-sm mb-1">Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="border p-2 w-full rounded"
          >
            {INVENTORY_CATEGORIES
              .filter(cat => cat.value !== "all")
              .map(cat => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
          </select>
        </div>

        {/* Quantity */}
        <div className="mb-3">
          <label className="block text-sm mb-1">Quantity</label>
          <input
            type="number"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            className="border p-2 w-full rounded"
          />
        </div>

        {/* Min Quantity */}
        <div className="mb-4">
          <label className="block text-sm mb-1">
            Minimum Quantity (Low Stock)
          </label>
          <input
            type="number"
            name="minQuantity"
            value={formData.minQuantity}
            onChange={handleChange}
            className="border p-2 w-full rounded"
          />
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded  bg-red-600  hover:bg-red-700 text-white"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded"
          >
            {isEdit ? "Update" : "Add"}
          </button>
        </div>
      </div>
    </div>
  );
}
