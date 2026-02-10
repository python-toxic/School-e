import { useState, useEffect } from "react";
import { Button } from "../ui/button.jsx";
import { Input } from "../ui/input.jsx";
import AddRouteModal from "../Transport/AddRouteModal.jsx";
import { getTransports, deleteTransport } from "../../services/transportService";

export default function RoutesTab() {
  const [routes, setRoutes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [expandedRouteId, setExpandedRouteId] = useState(null);

  const fetchRoutes = async () => {
    try {
      setLoading(true);
      const data = await getTransports();
      setRoutes(data);
    } catch (error) {
      console.error("Failed to fetch routes", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRoutes();
  }, []);

  const handleAddSuccess = () => {
    fetchRoutes();
    setIsAddOpen(false);
  };

  const handleDeleteRoute = async (id) => {
    if (window.confirm("Are you sure you want to delete this route?")) {
      try {
        await deleteTransport(id);
        setRoutes((prev) => prev.filter((route) => route._id !== id));
      } catch (error) {
        console.error("Failed to delete route", error);
        alert("Failed to delete route");
      }
    }
  };

  const toggleRouteDetails = (id) => {
    setExpandedRouteId(expandedRouteId === id ? null : id);
  };

  const filteredRoutes = routes.filter((route) =>
    route.busNumber.toLowerCase().includes(search.toLowerCase()) ||
    route.routeName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">

      <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm">
        <div className="flex gap-4 w-full max-w-md">
          <Input
            placeholder="Search by Bus Number or Route Name"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Button
          className="bg-blue-600 hover:bg-blue-700 text-white ml-4"
          onClick={() => setIsAddOpen(true)}
        >
          Add Route
        </Button>
      </div>

      {/* ROUTES DETAILED VIEW */}
      {loading ? (
        <div className="text-center p-8 text-gray-500">Loading routes...</div>
      ) : filteredRoutes.length === 0 ? (
        <div className="bg-white rounded-lg p-6 text-center text-gray-500">
          No routes found
        </div>
      ) : (
        <div className="grid gap-6">
          {filteredRoutes.map((route) => (
            <div
              key={route._id}
              className="bg-white rounded-lg shadow border border-gray-100 overflow-hidden"
            >
              <div className="p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2 py-1 rounded">Bus {route.busNumber}</span>
                      <span className="text-gray-500 text-sm">Vehicle: {route.vehicleNumber}</span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800">
                      {route.routeName}
                    </h3>
                    <div className="text-sm text-gray-600 mt-1 flex gap-4">
                      <span><strong>Start:</strong> {route.routeStarts}</span>
                      <span>→</span>
                      <span><strong>End:</strong> {route.routeEnds}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => toggleRouteDetails(route._id)}
                    >
                      {expandedRouteId === route._id ? "Hide Details" : "View Details"}
                    </Button>
                    <Button
                      size="sm"
                      className="bg-red-600 hover:bg-red-700 text-white"
                      onClick={() => handleDeleteRoute(route._id)}
                    >
                      Delete
                    </Button>
                  </div>
                </div>

                {/* EXPANDED DETAILS */}
                {expandedRouteId === route._id && (
                  <div className="mt-6 border-t pt-4 grid md:grid-cols-2 gap-8">
                    {/* Left: Staff Info */}
                    <div className="bg-gray-50 p-4 rounded-md">
                      <h4 className="font-semibold text-gray-700 mb-3 border-b pb-2">Staff Information</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Driver:</span>
                          <span className="font-medium">{route.driverName}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Driver Phone:</span>
                          <span className="font-medium">{route.driverPhone}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Conductor:</span>
                          <span className="font-medium">{route.conductorName}</span>
                        </div>
                      </div>
                    </div>

                    {/* Right: Stops */}
                    <div>
                      <h4 className="font-semibold text-gray-700 mb-3 border-b pb-2">Route Stops</h4>
                      <div className="max-h-60 overflow-y-auto pr-2">
                        <table className="w-full text-sm">
                          <thead className="bg-gray-100 text-gray-600 sticky top-0">
                            <tr>
                              <th className="p-2 text-left w-16">Seq</th>
                              <th className="p-2 text-left">Stop Name</th>
                            </tr>
                          </thead>
                          <tbody>
                            {route.stops.length === 0 ? (
                              <tr>
                                <td colSpan="2" className="p-3 text-center text-gray-500 italic">
                                  Direct Route (No intermediate stops)
                                </td>
                              </tr>
                            ) : (
                              route.stops.map((stop, index) => (
                                <tr key={index} className="border-b last:border-0 hover:bg-gray-50">
                                  <td className="p-2 text-gray-500">{index + 1}</td>
                                  <td className="p-2 font-medium">{stop}</td>
                                </tr>
                              ))
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ADD ROUTE MODAL */}
      <AddRouteModal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onSuccess={handleAddSuccess}
      />
    </div>
  );
}
