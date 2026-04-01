const express = require('express');
const Drug = require('../models/Drug');
const User = require('../models/User');
const { auth, allowRoles } = require('../middleware/auth');
const { sendDrugAnnouncementEmail } = require('../services/mailer');

const router = express.Router();

router.use(auth, allowRoles('mr'));

router.get('/drugs', async (req, res) => {
  const drugs = await Drug.find({ addedBy: req.user.id }).sort({ createdAt: -1 });
  res.json(drugs);
});

router.post('/drugs', async (req, res) => {
  try {
    const { name, description, category, targetSpecialization } = req.body;
    const drug = await Drug.create({
      name,
      description,
      category,
      targetSpecialization,
      addedBy: req.user.id,
    });

    const doctors = await User.find({
      role: 'doctor',
      status: 'approved',
      specialization: targetSpecialization,
    });

    await Promise.allSettled(
      doctors.map((doctor) =>
        sendDrugAnnouncementEmail({
          to: doctor.email,
          doctorName: doctor.name,
          drug,
        })
      )
    );

    res.status(201).json({ message: 'Drug added and notifications sent', drug, notified: doctors.length });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
