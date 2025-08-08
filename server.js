const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/zomatoDB', {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// Middlewares
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// This will serve your public folder directly
app.use(express.static(path.join(__dirname, 'public')));

// Mongoose User Model
const User = require('./models/User');

// Register API
app.post('/register', async (req, res) => {
    const { firstName, lastName, email, password } = req.body;

    try {
        const newUser = new User({ firstName, lastName, email, password });
        await newUser.save();
        res.status(200).json({ message: 'User registered successfully!' });
    } catch (err) {
        res.status(500).json({ message: 'Registration failed', error: err.message });
    }
});

// Start server
const PORT = 3000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
