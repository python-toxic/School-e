import { useState } from "react";
import { Button } from "../ui/button.jsx";
import { Input } from "../ui/input.jsx";

export default function AddRouteModal({ isOpen, onClose, onAddRoute }) {
  const [routeName, setRouteName] = useState("");
  const [startPoint, setStartPoint] = useState("");
  const [endPoint, setEndPoint] = useState("");
  const [stops, setStops] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!routeName || !startPoint || !endPoint) return;

    onAddRoute({
      id: Date.now(),
      routeName,
      startPoint,
      endPoint,
      stops: stops.split(",").map((s) => s.trim()),
    });

    setRouteName("");
    setStartPoint("");
    setEndPoint("");
    setStops("");
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg w-full max-w-md space-y-4">
        <h2 className="text-xl font-semibold">Add Route</h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          <Input
            placeholder="Route Name"
            value={routeName}
            onChange={(e) => setRouteName(e.target.value)}
          />
          <Input
            placeholder="Start Point"
            value={startPoint}
            onChange={(e) => setStartPoint(e.target.value)}
          />
          <Input
            placeholder="End Point"
            value={endPoint}
            onChange={(e) => setEndPoint(e.target.value)}
          />
          <Input
            placeholder="Stops (comma separated)"
            value={stops}
            onChange={(e) => setStops(e.target.value)}
          />

          <div className="flex justify-end gap-3 pt-3">
            <Button 
            className="bg-red-600 hover:bg-red-700 text-white"
            variant="outline" type="button" onClick={onClose}>
              Cancel
            </Button>
            <Button 
            className="bg-green-600 hover:bg-green-700 text-white"
            type="submit">Add Route</Button>
          </div>
        </form>
      </div>
    </div>
  );
}
