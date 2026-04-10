const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const User = require('./models/User');
const bcrypt = require('bcryptjs');

// Load env variables
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Seed Admin Account Function (auto-runs on startup)
const seedAdmin = async () => {
    try {
        const adminExists = await User.findOne({ email: 'admin@tournament.com' });
        if (!adminExists) {
            await User.create({
                name: 'System Admin',
                email: 'admin@tournament.com',
                password: 'adminpassword', // In real app, don't hardcode this
                role: 'admin'
            });
            console.log('Default Admin seeded: admin@tournament.com / adminpassword');
        }
    } catch (error) {
        console.error('Error seeding admin:', error);
    }
};

seedAdmin();

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/participant', require('./routes/participantRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));

// Basic route for testing
app.get('/', (req, res) => {
    res.send('API is running...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
