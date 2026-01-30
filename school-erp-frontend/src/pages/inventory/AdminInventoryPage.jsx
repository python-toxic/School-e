import { useState } from "react";
import inventoryData from "../../data/Admin/inventory.data.js";
import InventoryCategoryFilter from "../../components/Inventory/InventoryCategoryFilter.jsx";
import InventoryModal from "../../components/Inventory/InventoryModal.jsx";

export default function AdminInventoryPage() {
  const [items, setItems] = useState(inventoryData);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);

  const filteredItems = items.filter(item => {
    const matchSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchCategory =
      category === "all" || item.category === category;
    return matchSearch && matchCategory;
  });

  const handleAdd = () => {
    setEditItem(null);
    setIsModalOpen(true);
  };

  const handleEdit = (item) => {
    setEditItem(item);
    setIsModalOpen(true);
  };

  const handleSave = (data) => {
    if (editItem) {
      setItems(items.map(i =>
        i.id === editItem.id ? { ...data, id: i.id } : i
      ));
    } else {
      setItems([
        ...items,
        { ...data, id: Date.now() }
      ]);
    }
  };

  const getStatus = (item) => {
    if (item.quantity === 0) return "❌ Out";
    if (item.quantity <= item.minQuantity) return "⚠️ Low";
    return "✅ Available";
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Inventory Management</h1>
        <button
          onClick={handleAdd}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
        >
          + Add Item
        </button>
      </div>

      <InventoryCategoryFilter
        selected={category}
        onChange={setCategory}
      />

      <input
        type="text"
        placeholder="Search inventory..."
        className="border p-2 mb-4 w-full"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Item</th>
            <th className="border p-2">Category</th>
            <th className="border p-2">Qty</th>
            <th className="border p-2">Status</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredItems.map(item => (
            <tr key={item.id}  style={{textAlign:"center"}}>
              <td className="border p-2">{item.name}</td>
              <td className="border p-2 capitalize">
                {item.category.replace("-", " ")}
              </td>
              <td className="border p-2">{item.quantity}</td>
              <td className="border p-2">{getStatus(item)}</td>
              <td className="border p-2">
                <button
                  onClick={() => handleEdit(item)}
                  className="text-blue-600 mr-3"
                >
                  Edit
                </button>
              </td>
            </tr>
          ))}

          {filteredItems.length === 0 && (
            <tr>
              <td colSpan="5" className="text-center p-4 text-gray-500">
                No items found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <InventoryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        initialData={editItem}
      />
    </div>
  );
}
