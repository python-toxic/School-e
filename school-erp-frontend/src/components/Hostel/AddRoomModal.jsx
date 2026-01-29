import { useState } from "react";
import { Button } from "../ui/button.jsx";
import { Input } from "../ui/input.jsx";

export default function AddRoomModal({ isOpen, onClose, onAddRoom }) {
  const [roomNumber, setRoomNumber] = useState("");
  const [hostelName, setHostelName] = useState("");
  const [capacity, setCapacity] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!roomNumber || !hostelName || !capacity) return;

    onAddRoom({
      id: Date.now(),
      roomNumber,
      hostelName,
      capacity: Number(capacity),
      occupied: 0,
    });

    setRoomNumber("");
    setHostelName("");
    setCapacity("");
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg w-full max-w-md space-y-4">
        <h2 className="text-xl font-semibold">Add Room</h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          <Input
            placeholder="Room Number"
            value={roomNumber}
            onChange={(e) => setRoomNumber(e.target.value)}
          />
          <Input
            placeholder="Hostel Name"
            value={hostelName}
            onChange={(e) => setHostelName(e.target.value)}
          />
          <Input
            type="number"
            placeholder="Capacity"
            value={capacity}
            onChange={(e) => setCapacity(e.target.value)}
          />

          <div className="flex justify-end gap-3 pt-3">
            <Button 
            className="bg-red-600 hover:bg-red-700 text-white"
            variant="outline" type="button" onClick={onClose}>
              Cancel
            </Button>
            <Button 
            className="bg-green-600 hover:bg-green-700 text-white"
            type="submit">Add Room</Button>
          </div>
        </form>
      </div>
    </div>
  );
}
