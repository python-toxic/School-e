import { useState } from "react";
import { Button } from "../ui/button.jsx";
import { Input } from "../ui/input.jsx";
import { Select, SelectItem } from "../ui/Select.jsx";
import { createHostel, addRoom } from "../../services/hostelService.js";

export default function AddRoomModal({ isOpen, onClose, onSuccess, existingHostels }) {
  const [activeTab, setActiveTab] = useState("ROOM"); // "ROOM" or "HOSTEL"

  // Hostel Form State
  const [hostelData, setHostelData] = useState({
    name: "",
    type: "Boys",
    wardenName: "",
    wardenPhone: ""
  });

  // Room Form State
  const [roomData, setRoomData] = useState({
    hostelId: "",
    roomNumber: "",
    capacity: ""
  });

  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleHostelSubmit = async (e) => {
    e.preventDefault();
    if (!hostelData.name || !hostelData.wardenName) {
      alert("Please fill required fields");
      return;
    }

    try {
      setLoading(true);
      await createHostel(hostelData);
      setHostelData({ name: "", type: "Boys", wardenName: "", wardenPhone: "" });
      onSuccess();
    } catch (error) {
      alert("Failed to create hostel: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRoomSubmit = async (e) => {
    e.preventDefault();
    if (!roomData.hostelId || !roomData.roomNumber || !roomData.capacity) {
      alert("Please fill required fields");
      return;
    }

    try {
      setLoading(true);
      await addRoom(roomData.hostelId, {
        roomNumber: roomData.roomNumber,
        capacity: Number(roomData.capacity),
        occupied: 0
      });
      setRoomData({ hostelId: "", roomNumber: "", capacity: "" });
      onSuccess();
    } catch (error) {
      alert("Failed to add room: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg w-full max-w-md space-y-4">
        <h2 className="text-xl font-semibold mb-4">Manage Hostel</h2>

        {/* Custom Tabs */}
        <div className="flex border-b mb-4">
          <button
            className={`py-2 px-4 ${activeTab === "ROOM" ? "border-b-2 border-blue-600 text-blue-600 font-medium" : "text-gray-500"}`}
            onClick={() => setActiveTab("ROOM")}
          >
            Add Room
          </button>
          <button
            className={`py-2 px-4 ${activeTab === "HOSTEL" ? "border-b-2 border-blue-600 text-blue-600 font-medium" : "text-gray-500"}`}
            onClick={() => setActiveTab("HOSTEL")}
          >
            Add Hostel
          </button>
        </div>

        {activeTab === "HOSTEL" ? (
          <form onSubmit={handleHostelSubmit} className="space-y-3">
            <Input
              placeholder="Hostel Name (e.g. Boys Hostel A)"
              value={hostelData.name}
              onChange={(e) => setHostelData({ ...hostelData, name: e.target.value })}
            />

            <Select
              value={hostelData.type}
              onValueChange={(val) => setHostelData({ ...hostelData, type: val })}
            >
              <SelectItem value="Boys">Boys Hostel</SelectItem>
              <SelectItem value="Girls">Girls Hostel</SelectItem>
            </Select>

            <Input
              placeholder="Warden Name"
              value={hostelData.wardenName}
              onChange={(e) => setHostelData({ ...hostelData, wardenName: e.target.value })}
            />

            <Input
              placeholder="Warden Phone"
              value={hostelData.wardenPhone}
              onChange={(e) => setHostelData({ ...hostelData, wardenPhone: e.target.value })}
            />

            <div className="flex justify-end gap-3 pt-3">
              <Button variant="outline" type="button" onClick={onClose} disabled={loading}>Cancel</Button>
              <Button type="submit" disabled={loading} className="bg-blue-600 text-white hover:bg-blue-700"> Create Hostel</Button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleRoomSubmit} className="space-y-3">
            <Select
              value={roomData.hostelId}
              onValueChange={(val) => setRoomData({ ...roomData, hostelId: val })}
            >
              <SelectItem value="" disabled>Select Hostel</SelectItem>
              {existingHostels && existingHostels.map(h => (
                <SelectItem key={h._id} value={h._id}>{h.name}</SelectItem>
              ))}
            </Select>

            <Input
              placeholder="Room Number (e.g. 101)"
              value={roomData.roomNumber}
              onChange={(e) => setRoomData({ ...roomData, roomNumber: e.target.value })}
            />

            <Input
              type="number"
              placeholder="Capacity (e.g. 4)"
              value={roomData.capacity}
              onChange={(e) => setRoomData({ ...roomData, capacity: e.target.value })}
            />

            <div className="flex justify-end gap-3 pt-3">
              <Button variant="outline" type="button" onClick={onClose} disabled={loading}>Cancel</Button>
              <Button type="submit" disabled={loading} className="bg-green-600 text-white hover:bg-green-700">Add Room</Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
