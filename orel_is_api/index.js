const express = require('express');
const cors = require('cors');

const app = express();

// allow frontend to talk to backend
app.use(cors({
  origin: 'http://localhost:5173'
}));

app.use(express.json());

// routes
const apartmentRoutes = require('./routes/apartments');
const userRoutes = require('./routes/users');

app.use('/api/apartments', apartmentRoutes);
app.use('/api/users', userRoutes);

// root
app.get('/', (req, res) => {
  res.send('Orelis Residence API is working 💖');
});

app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
