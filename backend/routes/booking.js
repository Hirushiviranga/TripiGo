const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Booking = require('../models/Booking');
const Destination = require('../models/destination');
const Attraction = require('../models/attractions');

// 1. Multer Setup
const uploadDir = 'public/uploads';
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadDir),
    filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage: storage });

// --- DESTINATION ROUTES ---
router.post('/add-destination', upload.single('image'), async (req, res) => {
    try {
        const { name, description, province, type } = req.body; // Added 'type' to destData
        const imgUrl = `/uploads/${req.file.filename}`;
        const newDest = new Destination({ name, description, province, type, imgUrl });
        await newDest.save();
        res.status(201).json(newDest);
    } catch (err) { res.status(500).json({ error: "Upload failed" }); }
});

router.get('/get-destinations', async (req, res) => {
    try {
        const data = await Destination.find().sort({ createdAt: -1 });
        res.status(200).json(data);
    } catch (err) { res.status(500).json({ error: "Fetch failed" }); }
});

router.delete('/destination/:id', async (req, res) => {
    try {
        await Destination.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Deleted" });
    } catch (err) { res.status(500).json({ error: "Delete failed" }); }
});

// --- ATTRACTION ROUTES ---
router.post('/add-attraction', upload.single('image'), async (req, res) => {
    try {
        const { name, description, province, district, type } = req.body;
        const imgUrl = `/uploads/${req.file.filename}`;
        const newAttr = new Attraction({ name, description, province, district, type, imgUrl });
        await newAttr.save();
        res.status(201).json(newAttr);
    } catch (err) { res.status(500).json({ error: "Upload failed" }); }
});

router.get('/get-attractions', async (req, res) => {
    try {
        const data = await Attraction.find().sort({ createdAt: -1 });
        res.status(200).json(data);
    } catch (err) { res.status(500).json(err); }
});

router.delete('/attraction/:id', async (req, res) => {
    try {
        await Attraction.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Deleted" });
    } catch (err) { res.status(500).json(err); }
});

// --- BOOKING SYSTEM ROUTES ---

// 1. ADD NEW BOOKING
router.post('/add', async (req, res) => {
    try {
        const newBooking = new Booking({
            ...req.body,
            status: "Pending" // Default status as per project logic
        });
        await newBooking.save();
        res.status(201).json({ message: "Booking recorded!" });
    } catch (err) { res.status(500).json({ error: "Booking failed" }); }
});

// 2. GET ALL BOOKINGS (Filtered for Admin or specific User)
router.get('/all/:email', async (req, res) => {
    try {
        const query = req.params.email === 'admin001@gmail.com' ? {} : { email: req.params.email };
        const data = await Booking.find(query).sort({ createdAt: -1 });
        res.json(data);
    } catch (err) { res.status(500).json(err); }
});

// 3. UPDATE BOOKING STATUS (Confirm/Reject)
router.put('/update-status/:id', async (req, res) => {
    try {
        await Booking.findByIdAndUpdate(req.params.id, { status: req.body.status });
        res.json({ message: "Updated" });
    } catch (err) { res.status(500).json(err); }
});

// 4. CANCEL/DELETE BOOKING
// This allows the handleCancel function on the user side to work
router.delete('/cancel/:id', async (req, res) => {
    try {
        const deletedBooking = await Booking.findByIdAndDelete(req.params.id);
        if (!deletedBooking) {
            return res.status(404).json({ message: "Booking not found" });
        }
        res.status(200).json({ message: "Booking cancelled successfully" });
    } catch (err) {
        res.status(500).json({ error: "Failed to cancel booking" });
    }
});

module.exports = router;