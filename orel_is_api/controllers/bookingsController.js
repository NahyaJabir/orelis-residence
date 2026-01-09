const fs = require('fs');
const path = require('path');

const bookingsFile = path.join(__dirname, '../data/bookings.json');
const apartmentsFile = path.join(__dirname, '../data/apartments.json');

// Helpers
const readBookings = () => JSON.parse(fs.readFileSync(bookingsFile));
const writeBookings = (bookings) => fs.writeFileSync(bookingsFile, JSON.stringify(bookings, null, 2));
const readApartments = () => JSON.parse(fs.readFileSync(apartmentsFile));

// CREATE a booking
const createBooking = (req, res) => {
    const { apartmentId, userId, startDate, endDate, amount } = req.body;

    if (!apartmentId || !userId || !startDate || !endDate || !amount)
        return res.status(400).json({ error: 'All fields are required!' });

    const apartments = readApartments();
    const apartment = apartments.find(a => a.id === apartmentId);
    if (!apartment) return res.status(404).json({ error: 'Apartment not found!' });

    const bookings = readBookings();
    const newBooking = {
        id: bookings.length + 1,
        apartmentId,
        userId,
        startDate,
        endDate,
        amount,
        status: 'paid'
    };

    bookings.push(newBooking);
    writeBookings(bookings);

    res.status(201).json({ message: 'Booking created successfully 💖', data: newBooking });
};

// GET all bookings (optional: for admin or user)
const getBookings = (req, res) => {
    const bookings = readBookings();
    res.json({ message: 'Bookings fetched successfully 💖', data: bookings });
};

module.exports = { createBooking, getBookings };
