import { useState, useEffect } from "react";
import { Button } from "../ui/button.jsx";
import { Input } from "../ui/input.jsx";
import { updateRoom } from "../../services/hostelService.js";

export default function EditRoomModal({ isOpen, onClose, onSuccess, roomData, hostelId }) {
    const [formData, setFormData] = useState({
        roomNumber: "",
        capacity: "",
        occupied: ""
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (roomData) {
            setFormData({
                roomNumber: roomData.roomNumber,
                capacity: roomData.capacity,
                occupied: roomData.occupied
            });
        }
    }, [roomData]);

    if (!isOpen || !roomData) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            await updateRoom(hostelId, roomData._id, {
                roomNumber: formData.roomNumber,
                capacity: Number(formData.capacity),
                occupied: Number(formData.occupied)
            });
            onSuccess();
            onClose();
        } catch (error) {
            alert("Failed to update room: " + error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg w-full max-w-md space-y-4">
                <h2 className="text-xl font-semibold">Edit Room</h2>

                <form onSubmit={handleSubmit} className="space-y-3">
                    <div>
                        <label className="text-sm font-medium">Room Number</label>
                        <Input
                            value={formData.roomNumber}
                            onChange={(e) => setFormData({ ...formData, roomNumber: e.target.value })}
                        />
                    </div>

                    <div>
                        <label className="text-sm font-medium">Capacity</label>
                        <Input
                            type="number"
                            value={formData.capacity}
                            onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                        />
                    </div>

                    <div>
                        <label className="text-sm font-medium">Occupied</label>
                        <Input
                            type="number"
                            value={formData.occupied}
                            max={formData.capacity}
                            onChange={(e) => setFormData({ ...formData, occupied: e.target.value })}
                        />
                        <p className="text-xs text-gray-500 mt-1">
                            Availability: {formData.capacity - formData.occupied}
                        </p>
                    </div>

                    <div className="flex justify-end gap-3 pt-3">
                        <Button
                            variant="outline"
                            type="button"
                            onClick={onClose}
                            disabled={loading}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            className="bg-blue-600 text-white hover:bg-blue-700"
                            disabled={loading}
                        >
                            Update Room
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
