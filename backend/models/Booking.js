const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema({
    fullName: String,
    email: String, // Critical for filtering "My Bookings" later
    contact: String,
    idNumber: String,
    startDate: Date,
    days: Number,
    nights: Number,
    members: Number,
    itemReserved: String,
    status: { type: String, default: 'Confirmed' },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Booking', BookingSchema);