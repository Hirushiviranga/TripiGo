const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking'); // You'll need this model

// POST: Add a new booking
router.post('/add', async (req, res) => {
    try {
        const newBooking = new Booking({
            fullName: req.body.fullName,
            email: req.body.email, // This links it to the user's account
            contact: req.body.contact,
            idNumber: req.body.idNumber,
            startDate: req.body.startDate,
            days: req.body.days,
            nights: req.body.nights,
            members: req.body.members,
            itemReserved: req.body.itemReserved,
            status: req.body.status || "Pending"
        });

        const savedBooking = await newBooking.save();
        res.status(201).json(savedBooking);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to save booking" });
    }
});

module.exports = router;