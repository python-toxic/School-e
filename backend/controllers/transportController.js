import Transport from "../models/Transport.js";
import Student from "../models/Students.js";

// @desc    Get transport details for logged-in student
// @route   GET /api/transport/my-transport
export const getMyTransport = async (req, res) => {
  try {
    const student = await Student.findOne({ user: req.user._id }).populate("transport");
    
    if (!student) {
      return res.status(404).json({ message: "Student profile not found" });
    }

    if (!student.transport) {
        return res.status(404).json({ message: "No transport assigned" });
    }

    res.json({
        ...student.transport.toObject(),
        studentStop: student.transportStop // Add student specific stop
    });

  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// @desc    Get all transport items
// @route   GET /api/transport
// @access  Private
export const getTransports = async (req, res) => {
  try {
    const transports = await Transport.find().sort({ busNumber: 1 });
    res.json(transports);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// @desc    Create a new transport
// @route   POST /api/transport
// @access  Private/Admin
export const createTransport = async (req, res) => {
  try {
    const {
      busNumber,
      vehicleNumber,
      routeName,
      driverName,
      driverPhone,
      conductorName,
      routeStarts,
      routeEnds,
      stops,
    } = req.body;

    const transportExists = await Transport.findOne({ busNumber });
    if (transportExists) {
      return res.status(400).json({ message: "Transport with this Bus Number already exists" });
    }

    const transport = new Transport({
      busNumber,
      vehicleNumber,
      routeName,
      driverName,
      driverPhone,
      conductorName,
      routeStarts,
      routeEnds,
      stops,
    });

    const createdTransport = await transport.save();
    res.status(201).json(createdTransport);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// @desc    Update a transport
// @route   PUT /api/transport/:id
// @access  Private/Admin
export const updateTransport = async (req, res) => {
  try {
    const transport = await Transport.findById(req.params.id);

    if (transport) {
      transport.busNumber = req.body.busNumber || transport.busNumber;
      transport.vehicleNumber = req.body.vehicleNumber || transport.vehicleNumber;
      transport.routeName = req.body.routeName || transport.routeName;
      transport.driverName = req.body.driverName || transport.driverName;
      transport.driverPhone = req.body.driverPhone || transport.driverPhone;
      transport.conductorName = req.body.conductorName || transport.conductorName;
      transport.routeStarts = req.body.routeStarts || transport.routeStarts;
      transport.routeEnds = req.body.routeEnds || transport.routeEnds;
      transport.stops = req.body.stops || transport.stops;

      const updatedTransport = await transport.save();
      res.json(updatedTransport);
    } else {
      res.status(404).json({ message: "Transport not found" });
    }
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// @desc    Delete a transport
// @route   DELETE /api/transport/:id
// @access  Private/Admin
export const deleteTransport = async (req, res) => {
  try {
    const transport = await Transport.findById(req.params.id);

    if (transport) {
      await Transport.deleteOne({ _id: req.params.id }); 
      res.json({ message: "Transport removed" });
    } else {
      res.status(404).json({ message: "Transport not found" });
    }
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};
