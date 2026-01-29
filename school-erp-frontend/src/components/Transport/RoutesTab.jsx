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

  const handleDeleteRoute = (id) => {
    setRoutes((prev) => prev.filter((route) => route.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* ADD ROUTE BUTTON */}
      <div className="flex justify-end">
        <Button
          className="bg-blue-600 hover:bg-blue-700 text-white"
          onClick={() => setIsAddOpen(true)}
        >
          Add Route
        </Button>
      </div>

      {/* ROUTES DETAILED VIEW */}
      {routes.length === 0 ? (
        <div className="bg-white rounded-lg p-6 text-center text-gray-500">
          No routes added
        </div>
      ) : (
        routes.map((route, routeIndex) => (
          <div
            key={route.id}
            className="bg-white rounded-lg shadow p-6 space-y-4"
          >
            {/* ROUTE HEADER */}
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-lg font-semibold">
                  {routeIndex + 1}. {route.routeName}
                </h3>
                <p className="text-sm text-gray-600">
                  <strong>Start:</strong> {route.startPoint} &nbsp; | &nbsp;
                  <strong>End:</strong> {route.endPoint}
                </p>
              </div>

              <Button
                size="sm"
                className="bg-red-600 hover:bg-red-700 text-white"
                onClick={() => handleDeleteRoute(route.id)}
              >
                Delete Route
              </Button>
            </div>

            {/* STOPS TABLE */}
            <div>
              <h4 className="font-medium mb-2">Stops</h4>

              <table className="w-full text-sm border rounded">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="p-2 text-left">Order</th>
                    <th className="p-2 text-left">Stop Name</th>
                  </tr>
                </thead>
                <tbody>
                  {route.stops.length === 0 ? (
                    <tr>
                      <td
                        colSpan="2"
                        className="p-4 text-center text-gray-500"
                      >
                        No stops added
                      </td>
                    </tr>
                  ) : (
                    route.stops.map((stop, index) => (
                      <tr key={index} className="border-t">
                        <td className="p-2">{index + 1}</td>
                        <td className="p-2">{stop}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        ))
      )}

      {/* ADD ROUTE MODAL */}
      <AddRouteModal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onAddRoute={handleAddRoute}
      />
    </div>
  );
}
