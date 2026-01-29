import { useState } from "react";
import hostelRooms from "../../data/Admin/hostelRoom.data.js";
import { Button } from "../ui/button.jsx";
import AddRoomModal from "./AddRoomModal.jsx";

export default function RoomsTab() {
  const [rooms, setRooms] = useState(hostelRooms);
  const [isAddOpen, setIsAddOpen] = useState(false);

  const handleAddRoom = (newRoom) => {
    setRooms((prev) => [...prev, newRoom]);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-end">
        <Button 
        className="bg-blue-600 hover:bg-blue-700 text-white"
        onClick={() => setIsAddOpen(true)}>
          Add Room
        </Button>
      </div>

      {/* Rooms Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="p-3">Room No</th>
              <th className="p-3">Hostel</th>
              <th className="p-3">Capacity</th>
              <th className="p-3">Occupied</th>
              <th className="p-3">Available</th>
            </tr>
          </thead>
          <tbody>
            {rooms.map((room) => (
              <tr key={room.id} className="border-b"  style={{textAlign:"center"}}>
                <td className="p-3 font-medium">{room.roomNumber}</td>
                <td className="p-3">{room.hostelName}</td>
                <td className="p-3">{room.capacity}</td>
                <td className="p-3">{room.occupied}</td>
                <td className="p-3">
                  {room.capacity - room.occupied}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Room Modal */}
      <AddRoomModal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onAddRoom={handleAddRoom}
      />
    </div>
  );
}
