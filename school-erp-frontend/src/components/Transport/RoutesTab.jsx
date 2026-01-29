import { useState } from "react";
import transportRoutes from "../../data/Admin/transportRoute.data.js";
import { Button } from "../ui/button.jsx";
import AddRouteModal from "../Transport/AddRouteModal.jsx";

export default function RoutesTab() {
  const [routes, setRoutes] = useState(transportRoutes);
  const [isAddOpen, setIsAddOpen] = useState(false);

  const handleAddRoute = (newRoute) => {
    setRoutes((prev) => [...prev, newRoute]);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-end ">
        <Button 
          className="bg-blue-600 hover:bg-blue-700 text-white"
          onClick={() => setIsAddOpen(true)}>
          Add Route
        </Button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="p-3">Route Name</th>
              <th className="p-3">Start</th>
              <th className="p-3">End</th>
              <th className="p-3">Stops</th>
            </tr>
          </thead>
          <tbody>
            {routes.map((route) => (
              <tr key={route.id} className="border-b" style={{textAlign:"center"}}>
                <td className="p-3 font-medium">{route.routeName}</td>
                <td className="p-3">{route.startPoint}</td>
                <td className="p-3">{route.endPoint}</td>
                <td className="p-3">
                  {route.stops.join(", ")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <AddRouteModal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onAddRoute={handleAddRoute}
      />
    </div>
  );
}
