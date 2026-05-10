const express = require('express');
const router = express.Router();
const Complaint = require('../models/Complaint');
const { protect } = require('../middleware/auth');

// Submit complaint
router.post('/', protect, async (req, res) => {
  try {
    const { title, description, category, priority, location } = req.body;
    const complaint = await Complaint.create({
      title, description, category, priority, location,
      submittedBy: req.user._id
    });
    await complaint.populate(['category', 'submittedBy']);
    res.status(201).json({ success: true, complaint });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// Get user's complaints
router.get('/my', protect, async (req, res) => {
  try {
    const { status, category, page = 1, limit = 10 } = req.query;
    const filter = { submittedBy: req.user._id };
    if (status) filter.status = status;
    if (category) filter.category = category;

    const total = await Complaint.countDocuments(filter);
    const complaints = await Complaint.find(filter)
      .populate('category', 'name icon')
      .populate('submittedBy', 'name email')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json({ success: true, complaints, total, page: Number(page), pages: Math.ceil(total / limit) });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get single complaint
router.get('/:id', protect, async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id)
      .populate('category', 'name icon description')
      .populate('submittedBy', 'name email rollNumber department')
      .populate('assignedTo', 'name email')
      .populate('responses.respondedBy', 'name role');

    if (!complaint) return res.status(404).json({ success: false, message: 'Complaint not found' });
    if (complaint.submittedBy._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }
    res.json({ success: true, complaint });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Track by complaint ID
router.get('/track/:complaintId', protect, async (req, res) => {
  try {
    const complaint = await Complaint.findOne({ complaintId: req.params.complaintId })
      .populate('category', 'name icon')
      .populate('submittedBy', 'name email')
      .populate('responses.respondedBy', 'name role');

    if (!complaint) return res.status(404).json({ success: false, message: 'Complaint not found' });
    res.json({ success: true, complaint });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
