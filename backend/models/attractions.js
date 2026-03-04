const mongoose = require('mongoose');

const AttractionSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    province: { type: String, required: true },
    district: { type: String, required: true },
    type: { type: String, enum: ['Historical Place', 'Religious Place','Natural Beauty'], required: true },
    imgUrl: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Attraction', AttractionSchema);