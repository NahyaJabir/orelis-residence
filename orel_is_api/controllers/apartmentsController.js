const fs = require('fs');
const path = require('path');

const apartmentsFile = path.join(__dirname, '../data/apartments.json');

const readApartments = () => JSON.parse(fs.readFileSync(apartmentsFile));
const writeApartments = (apartments) => fs.writeFileSync(apartmentsFile, JSON.stringify(apartments, null, 2));

// GET all apartments
const getAllApartments = (req, res) => {
    const apartments = readApartments();
    res.json({ message: 'Apartments logic working from controller 🏢💖', data: apartments });
};

// ADD apartment
const addApartment = (req, res) => {
    const { name, location, rooms } = req.body;
    if (!name || !location || !rooms) return res.status(400).json({ error: 'All fields required!' });

    const apartments = readApartments();
    const newApartment = { id: apartments.length + 1, name, location, rooms, reviews: [] };
    apartments.push(newApartment);
    writeApartments(apartments);

    res.status(201).json({ message: 'Apartment added successfully 🏢✨', data: newApartment });
};

// ADD review
const addReview = (req, res) => {
    const apartmentId = parseInt(req.params.id);
    const { user, rating, comment } = req.body;

    const apartments = readApartments();
    const apartment = apartments.find(a => a.id === apartmentId);
    if (!apartment) return res.status(404).json({ error: 'Apartment not found!' });

    if (!user || !rating || !comment) return res.status(400).json({ error: 'All review fields required!' });

    const review = { id: apartment.reviews.length + 1, user, rating, comment };
    apartment.reviews.push(review);
    writeApartments(apartments);

    res.json({ message: 'Review added successfully ✨', data: review });
};

module.exports = { getAllApartments, addApartment, addReview };
