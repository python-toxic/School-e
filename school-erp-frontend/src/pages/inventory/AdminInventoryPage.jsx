import { useState } from "react";
import inventoryData from "../../data/Admin/inventory.data.js";
import InventoryCategoryFilter from "../../components/Inventory/InventoryCategoryFilter.jsx";

export default function AdminInventoryPage() {
  const [items] = useState(inventoryData);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const filteredItems = items.filter(item => {
    const matchSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "all" || item.category === category;

    return matchSearch && matchCategory;
  });

  const getStatus = (item) => {
    if (item.quantity === 0) return "❌ Out of Stock";
    if (item.quantity <= item.minQuantity) return "⚠️ Low Stock";
    return "✅ Available";
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Inventory Management
      </h1>

      {/* Category Filter */}
      <InventoryCategoryFilter
        selected={category}
        onChange={setCategory}
      />

      {/* Search */}
      <input
        type="text"
        placeholder="Search inventory..."
        className="border p-2 mb-4 w-full"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Table */}
      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Item</th>
            <th className="border p-2">Category</th>
            <th className="border p-2">Quantity</th>
            <th className="border p-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {filteredItems.map(item => (
            <tr key={item.id}   style={{textAlign:"center"}}>
              <td className="border p-2">{item.name}</td>
              <td className="border p-2 capitalize">
                {item.category.replace("-", " ")}
              </td>
              <td className="border p-2">{item.quantity}</td>
              <td className="border p-2">
                {getStatus(item)}
              </td>
            </tr>
          ))}

          {filteredItems.length === 0 && (
            <tr>
              <td colSpan="4" className="text-center p-4 text-gray-500">
                No inventory items found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
