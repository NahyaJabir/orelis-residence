const fs = require('fs');
const path = require('path');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const SECRET_KEY = 'orelissecret123';
const usersFile = path.join(__dirname, '../data/users.json');

// Helper functions
const readUsers = () => JSON.parse(fs.readFileSync(usersFile));
const writeUsers = (users) => fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));

// REGISTER
const registerUser = async (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ error: 'All fields required!' });

    const users = readUsers();
    if (users.find(u => u.email === email)) return res.status(400).json({ error: 'User already exists!' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = { id: users.length + 1, name, email, password: hashedPassword };
    users.push(newUser);
    writeUsers(users);

    res.status(201).json({ message: 'User registered successfully ✨', data: { id: newUser.id, name, email } });
};

// LOGIN
const loginUser = async (req, res) => {
    const { email, password } = req.body;
    const users = readUsers();
    const user = users.find(u => u.email === email);
    if (!user) return res.status(400).json({ error: 'Invalid email or password!' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ error: 'Invalid email or password!' });

    const token = jwt.sign({ id: user.id, email: user.email, name: user.name }, SECRET_KEY, { expiresIn: '1h' });
    res.json({ message: 'Login successful ✨', data: { id: user.id, name: user.name, email: user.email }, token });
};

module.exports = { registerUser, loginUser };
