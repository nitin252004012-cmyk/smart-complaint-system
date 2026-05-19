const Complaint = require("../models/Complaint");

// @desc  Add new complaint
// @route POST /api/complaints
const addComplaint = async (req, res) => {
  const { name, email, title, description, category, location } = req.body;
  try {
    if (!name || !email || !title || !description || !category || !location) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const complaint = await Complaint.create({
      name, email, title, description, category, location,
    });
    res.status(201).json({ message: "Complaint registered successfully", complaint });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc  Get all complaints
// @route GET /api/complaints
const getAllComplaints = async (req, res) => {
  try {
    const { category, status } = req.query;
    let filter = {};
    if (category) filter.category = category;
    if (status) filter.status = status;

    const complaints = await Complaint.find(filter).sort({ createdAt: -1 });
    res.json(complaints);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc  Get single complaint
// @route GET /api/complaints/:id
const getComplaintById = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) return res.status(404).json({ message: "Complaint not found" });
    res.json(complaint);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc  Update complaint status
// @route PUT /api/complaints/:id
const updateComplaintStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const complaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    if (!complaint) return res.status(404).json({ message: "Complaint not found" });
    res.json({ message: "Status updated successfully", complaint });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc  Delete complaint
// @route DELETE /api/complaints/:id
const deleteComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findByIdAndDelete(req.params.id);
    if (!complaint) return res.status(404).json({ message: "Complaint not found" });
    res.json({ message: "Complaint deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc  Search complaint by location
// @route GET /api/complaints/search?location=Ghaziabad
const searchByLocation = async (req, res) => {
  try {
    const { location } = req.query;
    if (!location) return res.status(400).json({ message: "Location query required" });
    const complaints = await Complaint.find({
      location: { $regex: location, $options: "i" },
    });
    res.json(complaints);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  addComplaint,
  getAllComplaints,
  getComplaintById,
  updateComplaintStatus,
  deleteComplaint,
  searchByLocation,
};
