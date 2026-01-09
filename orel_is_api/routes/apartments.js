const express = require('express');
const router = express.Router();

const authenticate = require('../middleware/authMiddleware');
const { getAllApartments, addApartment, addReview } = require('../controllers/apartmentsController');

// GET all apartments → public
router.get('/', getAllApartments);

// POST apartment → protected
router.post('/', authenticate, addApartment);

// POST review → protected
router.post('/:id/reviews', authenticate, addReview);

module.exports = router;
