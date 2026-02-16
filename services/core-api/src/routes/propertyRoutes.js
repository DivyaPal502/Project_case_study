const express = require('express');
const router = express.Router();
const Property = require('../models/Property');
const mongoose = require('mongoose');
const { getLocalProperties } = require('../services/dataService');

// @desc    Fetch all properties with optional filters
// @route   GET /api/properties
// @access  Public
router.get('/', async (req, res) => {
    try {
        const { minPrice, maxPrice, bedrooms, location } = req.query;

        // Fallback check
        if (mongoose.connection.readyState !== 1) {
            console.log('Serving from local JSON files (Fallback)');
            let properties = getLocalProperties();

            // Basic in-memory filtering for fallback
            if (minPrice) properties = properties.filter(p => p.price >= Number(minPrice));
            if (maxPrice) properties = properties.filter(p => p.price <= Number(maxPrice));
            if (bedrooms) properties = properties.filter(p => p.features.bedrooms >= Number(bedrooms));
            if (location) properties = properties.filter(p => p.location.toLowerCase().includes(location.toLowerCase()));

            return res.json(properties);
        }

        const query = {};
        // ... rest of the original logic
        if (minPrice) {
            query.price = { $gte: Number(minPrice) };
        }
        if (maxPrice) {
            query.price = { ...query.price, $lte: Number(maxPrice) };
        }
        if (bedrooms) {
            query['features.bedrooms'] = { $gte: Number(bedrooms) };
        }
        if (location) {
            query.location = { $regex: location, $options: 'i' };
        }

        const properties = await Property.find(query);
        res.json(properties);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @desc    Fetch single property by ID
// @route   GET /api/properties/:id
// @access  Public
router.get('/:id', async (req, res) => {
    try {
        const property = await Property.findById(req.params.id);
        if (property) {
            res.json(property);
        } else {
            res.status(404).json({ message: 'Property not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @desc    Get simulated comparison
// @route   POST /api/properties/compare
// @access  Public (proxies to Python service ideally, but we can do simple stuff here)
// For now, let's just return the properties for the frontend to display.
router.post('/compare', async (req, res) => {
    const { ids } = req.body;
    try {
        const properties = await Property.find({ _id: { $in: ids } });
        res.json(properties);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
