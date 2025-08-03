const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/intern-dashboard')
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('MongoDB connection error:', err));

// User Schema
const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    referralCode: { type: String, required: true, unique: true },
    donationsRaised: { type: Number, default: 0 },
    rewards: [{
        id: Number,
        name: String,
        unlocked: Boolean,
        description: String
    }]
}, { timestamps: true });

const User = mongoose.model('User', userSchema);

// Seed database with dummy data if empty
const seedDatabase = async () => {
    try {
        const userCount = await User.countDocuments();
        if (userCount === 0) {
            console.log('Seeding database with dummy data...');
            await User.insertMany(dummyUsers.map(user => ({
                name: user.name,
                email: user.email,
                referralCode: user.referralCode,
                donationsRaised: user.donationsRaised,
                rewards: user.rewards
            })));
            console.log('Database seeded successfully!');
        }
    } catch (error) {
        console.log('Seeding skipped, using dummy data fallback:', error.message);
    }
};

// Call seed function after connection
mongoose.connection.once('open', () => {
    seedDatabase();
});

// Dummy data
const dummyUsers = [
    {
        id: 1,
        name: "John Doe",
        email: "john@example.com",
        referralCode: "john2025",
        donationsRaised: 15000,
        rewards: [
            { id: 1, name: "Coffee Voucher", unlocked: true, description: "Free coffee for a week" },
            { id: 2, name: "Gift Card", unlocked: true, description: "$50 Amazon gift card" },
            { id: 3, name: "Premium Access", unlocked: false, description: "Premium features access" }
        ]
    },
    {
        id: 2,
        name: "Jane Smith",
        email: "jane@example.com",
        referralCode: "jane2025",
        donationsRaised: 25000,
        rewards: [
            { id: 1, name: "Coffee Voucher", unlocked: true, description: "Free coffee for a week" },
            { id: 2, name: "Gift Card", unlocked: true, description: "$50 Amazon gift card" },
            { id: 3, name: "Premium Access", unlocked: true, description: "Premium features access" }
        ]
    },
    {
        id: 3,
        name: "Mike Johnson",
        email: "mike@example.com",
        referralCode: "mike2025",
        donationsRaised: 8000,
        rewards: [
            { id: 1, name: "Coffee Voucher", unlocked: true, description: "Free coffee for a week" },
            { id: 2, name: "Gift Card", unlocked: false, description: "$50 Amazon gift card" },
            { id: 3, name: "Premium Access", unlocked: false, description: "Premium features access" }
        ]
    },
    {
        id: 4,
        name: "Sarah Wilson",
        email: "sarah@example.com",
        referralCode: "sarah2025",
        donationsRaised: 32000,
        rewards: [
            { id: 1, name: "Coffee Voucher", unlocked: true, description: "Free coffee for a week" },
            { id: 2, name: "Gift Card", unlocked: true, description: "$50 Amazon gift card" },
            { id: 3, name: "Premium Access", unlocked: true, description: "Premium features access" }
        ]
    }
];

// Routes

// User login (checks MongoDB first, falls back to dummy data)
app.post('/api/login', async (req, res) => {
    const { email } = req.body;

    try {
        // Try to find user in MongoDB first
        let user = await User.findOne({ email });

        if (user) {
            res.json({ success: true, user });
            return;
        }

        // Fall back to dummy data
        user = dummyUsers.find(u => u.email === email);

        if (user) {
            res.json({ success: true, user });
        } else {
            // Return first user as default
            res.json({ success: true, user: dummyUsers[0] });
        }
    } catch (error) {
        console.error('Login error:', error);
        // Fall back to dummy data on database error
        const user = dummyUsers.find(u => u.email === email) || dummyUsers[0];
        res.json({ success: true, user });
    }
});

// User signup (saves to MongoDB with fallback)
app.post('/api/signup', async (req, res) => {
    const { name, email } = req.body;

    try {
        const referralCode = `${name.toLowerCase().replace(/\s+/g, '')}2025`;

        // Try to create user in MongoDB first
        const newUser = new User({
            name,
            email,
            referralCode,
            donationsRaised: 0,
            rewards: [
                { id: 1, name: "Coffee Voucher", unlocked: false, description: "Free coffee for a week" },
                { id: 2, name: "Gift Card", unlocked: false, description: "$50 Amazon gift card" },
                { id: 3, name: "Premium Access", unlocked: false, description: "Premium features access" }
            ]
        });

        const savedUser = await newUser.save();
        res.json({ success: true, user: savedUser });

    } catch (error) {
        console.error('Signup error:', error);

        // Fall back to dummy data
        const newUser = {
            id: dummyUsers.length + 1,
            name,
            email,
            referralCode: `${name.toLowerCase().replace(/\s+/g, '')}2025`,
            donationsRaised: 0,
            rewards: [
                { id: 1, name: "Coffee Voucher", unlocked: false, description: "Free coffee for a week" },
                { id: 2, name: "Gift Card", unlocked: false, description: "$50 Amazon gift card" },
                { id: 3, name: "Premium Access", unlocked: false, description: "Premium features access" }
            ]
        };

        dummyUsers.push(newUser);
        res.json({ success: true, user: newUser });
    }
});

// Get user dashboard data
app.get('/api/dashboard/:userId', (req, res) => {
    const userId = parseInt(req.params.userId);
    const user = dummyUsers.find(u => u.id === userId);

    if (user) {
        res.json(user);
    } else {
        res.status(404).json({ error: 'User not found' });
    }
});

// Get leaderboard
app.get('/api/leaderboard', (req, res) => {
    const leaderboard = dummyUsers
        .sort((a, b) => b.donationsRaised - a.donationsRaised)
        .map((user, index) => ({
            rank: index + 1,
            name: user.name,
            donationsRaised: user.donationsRaised,
            referralCode: user.referralCode
        }));

    res.json(leaderboard);
});

// Get all users
app.get('/api/users', (req, res) => {
    res.json(dummyUsers);
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'Server is running' });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
