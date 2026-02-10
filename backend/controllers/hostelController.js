import Hostel from "../models/Hostel.js";

// @desc    Get all hostels
// @route   GET /api/hostel
// @access  Private
export const getHostels = async (req, res) => {
  try {
    const hostels = await Hostel.find();
    res.json(hostels);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// @desc    Create a new hostel
// @route   POST /api/hostel
// @access  Private/Admin
export const createHostel = async (req, res) => {
  try {
    const { name, type, wardenName, wardenPhone, rooms } = req.body;

    const hostelExists = await Hostel.findOne({ name });
    if (hostelExists) {
      return res.status(400).json({ message: "Hostel with this name already exists" });
    }

    const hostel = new Hostel({
      name,
      type,
      wardenName,
      wardenPhone,
      rooms: rooms || [],
    });

    const createdHostel = await hostel.save();
    res.status(201).json(createdHostel);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// @desc    Update a hostel (including rooms)
// @route   PUT /api/hostel/:id
// @access  Private/Admin
export const updateHostel = async (req, res) => {
  try {
    const hostel = await Hostel.findById(req.params.id);

    if (hostel) {
      hostel.name = req.body.name || hostel.name;
      hostel.type = req.body.type || hostel.type;
      hostel.wardenName = req.body.wardenName || hostel.wardenName;
      hostel.wardenPhone = req.body.wardenPhone || hostel.wardenPhone;
      
      if (req.body.rooms) {
        hostel.rooms = req.body.rooms;
      }

      const updatedHostel = await hostel.save();
      res.json(updatedHostel);
    } else {
      res.status(404).json({ message: "Hostel not found" });
    }
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// @desc    Delete a hostel
// @route   DELETE /api/hostel/:id
// @access  Private/Admin
export const deleteHostel = async (req, res) => {
  try {
    const hostel = await Hostel.findById(req.params.id);

    if (hostel) {
      await Hostel.deleteOne({ _id: req.params.id }); 
      res.json({ message: "Hostel removed" });
    } else {
      res.status(404).json({ message: "Hostel not found" });
    }
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// @desc    Add a room to a hostel
// @route   POST /api/hostel/:id/rooms
// @access  Private/Admin
export const addRoom = async (req, res) => {
  try {
    const hostel = await Hostel.findById(req.params.id);
    if (hostel) {
      const { roomNumber, capacity, occupied } = req.body;
      // Check if room number exists
      if (hostel.rooms.find(r => r.roomNumber === roomNumber)) {
          return res.status(400).json({ message: "Room number already exists in this hostel" });
      }

      const newRoom = { roomNumber, capacity, occupied: occupied || 0 };
      hostel.rooms.push(newRoom);
      
      await hostel.save();
      res.status(201).json(hostel);
    } else {
        res.status(404).json({ message: "Hostel not found" });
    }
  } catch (error) {
      res.status(500).json({ message: "Server Error", error: error.message });
  }
};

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
        room.capacity = req.body.capacity !== undefined ? req.body.capacity : room.capacity;
        
        // Handle occupied update specifically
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
