import { INVENTORY_CATEGORIES } from "../../data/Admin/Inventory.constants.js";

export default function InventoryCategoryFilter({ selected, onChange }) {
  return (
    <div className="flex gap-2 mb-4">
      {INVENTORY_CATEGORIES.map(cat => (
        <button
          key={cat.value}
          onClick={() => onChange(cat.value)}
          className={`px-4 py-2 rounded border 
            ${selected === cat.value
              ? "bg-blue-700 text-white"
              : "bg-white text-black hover:bg-gray-100"
            }`}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}
