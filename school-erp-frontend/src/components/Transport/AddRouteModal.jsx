import { useState } from "react";
import { Button } from "../ui/button.jsx";
import { Input } from "../ui/input.jsx";
import { createTransport } from "../../services/transportService";

export default function AddRouteModal({ isOpen, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    busNumber: "",
    vehicleNumber: "",
    routeName: "",
    driverName: "",
    driverPhone: "",
    conductorName: "",
    routeStarts: "",
    routeEnds: "",
    stops: "",
  });
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.busNumber || !formData.routeName || !formData.driverName) {
      alert("Please fill all required fields");
      return;
    }

    try {
      setLoading(true);
      const payload = {
        ...formData,
        stops: formData.stops.split(",").map((s) => s.trim()),
      };

      await createTransport(payload);

      setFormData({
        busNumber: "",
        vehicleNumber: "",
        routeName: "",
        driverName: "",
        driverPhone: "",
        conductorName: "",
        routeStarts: "",
        routeEnds: "",
        stops: "",
      });
      onSuccess();
    } catch (error) {
      console.error("Failed to add route", error);
      alert("Failed to add route: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 overflow-y-auto">
      <div className="bg-white p-6 rounded-lg w-full max-w-lg space-y-4 my-8">
        <h2 className="text-xl font-semibold">Add Transport Route</h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <Input
              name="busNumber"
              placeholder="Bus Number *"
              value={formData.busNumber}
              onChange={handleChange}
            />
            <Input
              name="vehicleNumber"
              placeholder="Vehicle Number *"
              value={formData.vehicleNumber}
              onChange={handleChange}
            />
          </div>

          <Input
            name="routeName"
            placeholder="Route Name *"
            value={formData.routeName}
            onChange={handleChange}
          />

          <div className="grid grid-cols-2 gap-3">
            <Input
              name="driverName"
              placeholder="Driver Name *"
              value={formData.driverName}
              onChange={handleChange}
            />
            <Input
              name="driverPhone"
              placeholder="Driver Phone *"
              value={formData.driverPhone}
              onChange={handleChange}
            />
          </div>

          <Input
            name="conductorName"
            placeholder="Conductor Name *"
            value={formData.conductorName}
            onChange={handleChange}
          />

          <div className="grid grid-cols-2 gap-3">
            <Input
              name="routeStarts"
              placeholder="Start Point *"
              value={formData.routeStarts}
              onChange={handleChange}
            />
            <Input
              name="routeEnds"
              placeholder="End Point *"
              value={formData.routeEnds}
              onChange={handleChange}
            />
          </div>

          <Input
            name="stops"
            placeholder="Stops (comma separated)"
            value={formData.stops}
            onChange={handleChange}
          />

          <div className="flex justify-end gap-3 pt-3">
            <Button
              className="bg-red-600 hover:bg-red-700 text-white"
              variant="outline" type="button" onClick={onClose} disabled={loading}>
              Cancel
            </Button>
            <Button
              className="bg-green-600 hover:bg-green-700 text-white"
              type="submit" disabled={loading}>{loading ? "Adding..." : "Add Route"}</Button>
          </div>
        </form>
      </div>
    </div>
  );
}
