const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
    external_id: {
        type: Number,
        required: true,
        unique: true
    },
    title: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    features: {
        bedrooms: Number,
        bathrooms: Number,
        size_sqft: Number,
        amenities: [String]
    },
    images: [String]
}, {
    timestamps: true
});

module.exports = mongoose.model('Property', propertySchema);
