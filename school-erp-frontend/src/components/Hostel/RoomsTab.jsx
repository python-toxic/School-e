import { useState, useEffect } from "react";
import { Button } from "../ui/button.jsx";
import { Input } from "../ui/input.jsx";
import AddRoomModal from "./AddRoomModal.jsx";
import EditRoomModal from "./EditRoomModal.jsx";
import { getHostels } from "../../services/hostelService.js";

export default function RoomsTab() {
  const [hostels, setHostels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [selectedHostelId, setSelectedHostelId] = useState(null);
  const [search, setSearch] = useState("");

  const fetchHostels = async () => {
    try {
      setLoading(true);
      const data = await getHostels();
      setHostels(data);
    } catch (error) {
      console.error("Failed to fetch hostels", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHostels();
  }, []);

  const handleSuccess = () => {
    fetchHostels();
    setIsAddOpen(false);
    setIsEditOpen(false);
  };

  const handleEditRoom = (room, hostelId) => {
    setSelectedRoom(room);
    setSelectedHostelId(hostelId);
    setIsEditOpen(true);
  };

  // Flatten rooms for display if needed, or iterate hostels to show them categorized
  // The requirement is: "details of both boys and girls hostel woud be there including the no of rooms vaccancy in rooms ,warden no etc"

  const filteredHostels = hostels.filter(h =>
    h.name.toLowerCase().includes(search.toLowerCase()) ||
    h.type.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Header controls */}
      <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm">
        <div className="flex gap-4 w-full max-w-md">
          <Input
            placeholder="Search Hostels..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Button
          className="bg-blue-600 hover:bg-blue-700 text-white ml-4"
          onClick={() => setIsAddOpen(true)}>
          Add Hostel / Room
        </Button>
      </div>

      {loading ? (
        <div className="text-center p-8 text-gray-500">Loading hostel details...</div>
      ) : filteredHostels.length === 0 ? (
        <div className="bg-white rounded-lg p-6 text-center text-gray-500">
          No hostels found. Add one to get started.
        </div>
      ) : (
        filteredHostels.map((hostel) => {
          const totalCapacity = hostel.rooms.reduce((sum, r) => sum + r.capacity, 0);
          const totalOccupied = hostel.rooms.reduce((sum, r) => sum + r.occupied, 0);
          const totalVacancy = totalCapacity - totalOccupied;

          return (
            <div key={hostel._id} className="bg-white rounded-lg shadow overflow-hidden border border-gray-100">
              <div className="p-6 border-b bg-gray-50 flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-xl font-bold text-gray-800">{hostel.name}</h3>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${hostel.type === 'Boys' ? 'bg-blue-100 text-blue-700' : 'bg-pink-100 text-pink-700'}`}>
                      {hostel.type} Hostel
                    </span>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-4 text-sm">
                    <div>
                      <p className="text-gray-500">Warden Name</p>
                      <p className="font-semibold">{hostel.wardenName}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Warden Contact</p>
                      <p className="font-semibold text-blue-600">{hostel.wardenPhone}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Total Rooms</p>
                      <p className="font-semibold">{hostel.rooms.length}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Vacancy</p>
                      <p className={`font-semibold ${totalVacancy > 0 ? 'text-green-600' : 'text-red-500'}`}>
                        {totalVacancy} / {totalCapacity} beds
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Rooms List */}
              <div className="p-0">
                {hostel.rooms.length === 0 ? (
                  <div className="p-8 text-center text-gray-400 italic">No rooms added yet</div>
                ) : (
                  <table className="w-full text-sm">
                    <thead className="bg-white text-gray-500 border-b">
                      <tr>
                        <th className="p-3 text-left pl-6">Room No</th>
                        <th className="p-3 text-center">Capacity</th>
                        <th className="p-3 text-center">Occupied</th>
                        <th className="p-3 text-center">Vacancy</th>
                        <th className="p-3 text-center">Status</th>
                        <th className="p-3 text-center">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {hostel.rooms.map((room) => {
                        const vacancy = room.capacity - room.occupied;
                        return (
                          <tr key={room._id} className="border-b last:border-0 hover:bg-gray-50">
                            <td className="p-3 pl-6 font-medium">{room.roomNumber}</td>
                            <td className="p-3 text-center">{room.capacity}</td>
                            <td className="p-3 text-center">{room.occupied}</td>
                            <td className="p-3 text-center font-medium text-gray-700">{vacancy}</td>
                            <td className="p-3 text-center">
                              {vacancy === 0 ? (
                                <span className="text-red-500 text-xs font-bold">FULL</span>
                              ) : (
                                <span className="text-green-600 text-xs font-bold">AVAILABLE</span>
                              )}
                            </td>
                            <td className="p-3 text-center">
                              <Button
                                variant="ghost"
                                size="sm"
                                className="text-blue-600 hover:text-blue-800 hover:bg-blue-50"
                                onClick={() => handleEditRoom(room, hostel._id)}
                              >
                                Edit
                              </Button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          );
        })
      )}

      {/* Add Room/Hostel Modal */}
      <AddRoomModal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onSuccess={handleSuccess}
        existingHostels={hostels}
      />

      {/* Edit Room Modal */}
      <EditRoomModal
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        roomData={selectedRoom}
        hostelId={selectedHostelId}
        onSuccess={handleSuccess}
      />
    </div>
  );
}
