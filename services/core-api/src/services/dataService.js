const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '../../data');
const BASICS_FILE = path.join(DATA_DIR, 'property_basics.json');
const CHARACTERISTICS_FILE = path.join(DATA_DIR, 'property_characteristics.json');
const IMAGES_FILE = path.join(DATA_DIR, 'property_images.json');

const getLocalProperties = () => {
    try {
        const basics = JSON.parse(fs.readFileSync(BASICS_FILE, 'utf-8'));
        const characteristics = JSON.parse(fs.readFileSync(CHARACTERISTICS_FILE, 'utf-8'));
        const images = JSON.parse(fs.readFileSync(IMAGES_FILE, 'utf-8'));

        const characteristicsMap = new Map(characteristics.map(item => [item.id, item]));
        const imagesMap = new Map();

        images.forEach(img => {
            if (!imagesMap.has(img.id)) imagesMap.set(img.id, []);
            imagesMap.get(img.id).push(img.image_url);
        });

        return basics.map(basic => {
            const char = characteristicsMap.get(basic.id) || {};
            const imgs = imagesMap.get(basic.id) || [];
            return {
                _id: basic.id, // Using the same ID for local mock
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
    } catch (error) {
        console.error('Failed to load local JSON files:', error);
        return [];
    }
};

module.exports = { getLocalProperties };
