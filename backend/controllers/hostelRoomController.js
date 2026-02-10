// @desc    Update a room in a hostel
// @route   PUT /api/hostel/:hostelId/rooms/:roomId
// @access  Private/Admin
export const updateRoom = async (req, res) => {
  try {
    const hostel = await Hostel.findById(req.params.hostelId);
    if (hostel) {
      const room = hostel.rooms.id(req.params.roomId);
      if (room) {
        room.roomNumber = req.body.roomNumber || room.roomNumber;
        room.capacity = req.body.capacity || room.capacity;
        // Check for occupied being 0 is valid, so check for undefined/null
        if (req.body.occupied !== undefined && req.body.occupied !== null) {
             room.occupied = req.body.occupied;
        }
        
        await hostel.save();
        res.json(hostel);
      } else {
        res.status(404).json({ message: "Room not found" });
      }
    } else {
      res.status(404).json({ message: "Hostel not found" });
    }
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};
