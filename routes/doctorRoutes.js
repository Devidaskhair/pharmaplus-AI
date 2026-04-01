const express = require('express');
const Drug = require('../models/Drug');
const Feedback = require('../models/Feedback');
const User = require('../models/User');
const { auth, allowRoles } = require('../middleware/auth');

const router = express.Router();

router.use(auth, allowRoles('doctor'));

router.get('/drugs', async (req, res) => {
  const doctor = await User.findById(req.user.id);
  const drugs = await Drug.find({ targetSpecialization: doctor.specialization })
    .populate('addedBy', 'name email company')
    .sort({ createdAt: -1 });
  res.json(drugs);
});

router.post('/feedback', async (req, res) => {
  try {
    const { drugId, opinion, message } = req.body;
    const feedback = await Feedback.findOneAndUpdate(
      { doctorId: req.user.id, drugId },
      { opinion, message: message || '' },
      { upsert: true, new: true, runValidators: true }
    );
    res.status(201).json({ message: 'Feedback saved', feedback });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
