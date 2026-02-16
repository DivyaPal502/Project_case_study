const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Property = require('../models/Property');
const connectDB = require('../config/db');

dotenv.config();

// Paths to JSON files
const DATA_DIR = path.join(__dirname, '../../data');
const BASICS_FILE = path.join(DATA_DIR, 'property_basics.json');
const CHARACTERISTICS_FILE = path.join(DATA_DIR, 'property_characteristics.json');
const IMAGES_FILE = path.join(DATA_DIR, 'property_images.json');

const seedData = async () => {
    try {
        await connectDB();

        // Read JSON files
        const basics = JSON.parse(fs.readFileSync(BASICS_FILE, 'utf-8'));
        const characteristics = JSON.parse(fs.readFileSync(CHARACTERISTICS_FILE, 'utf-8'));
        const images = JSON.parse(fs.readFileSync(IMAGES_FILE, 'utf-8'));

        console.log('Read data files...');

        // Verify data integrity
        if (!basics || !characteristics || !images) {
            throw new Error('Failed to read one or more data files');
        }

        // Merge Data
        // Create lookup maps for O(1) flow
        const characteristicsMap = new Map(characteristics.map(item => [item.id, item]));
        const imagesMap = new Map();

        images.forEach(img => {
            if (!imagesMap.has(img.id)) {
                imagesMap.set(img.id, []);
            }
            imagesMap.get(img.id).push(img.image_url);
        });

        const mergedProperties = basics.map(basic => {
            const char = characteristicsMap.get(basic.id) || {};
            const imgs = imagesMap.get(basic.id) || [];

            return {
                external_id: basic.id,
                title: basic.title,
                price: basic.price,
                location: basic.location,
                features: {
                    bedrooms: char.bedrooms,
                    bathrooms: char.bathrooms,
                    size_sqft: char.size_sqft,
                    amenities: char.amenities || []
                },
                images: imgs
            };
        });

        console.log(`Merged ${mergedProperties.length} properties.`);

        // Clear existing data
        await Property.deleteMany({});
        console.log('Cleared existing properties from DB.');

        // Insert new data
        await Property.insertMany(mergedProperties);
        console.log('Data Imported Successfully!');

        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

seedData();
