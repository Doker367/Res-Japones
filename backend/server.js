const express = require('express');
const cors = require('cors');
require('dotenv').config();

const contactRoutes = require('./routes/contactRoutes');
const reviewsRoutes = require('./routes/reviewsRoutes');
const chatbotRoutes = require('./routes/chatbotRoutes');
const menuRoutes = require('./routes/menuRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/contact', contactRoutes);
app.use('/api/reviews', reviewsRoutes);
app.use('/api/chatbot', chatbotRoutes);
app.use('/api/menu', menuRoutes);
const path = require('path');
app.use('/img', express.static(path.join(__dirname, 'public', 'img')));

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'いらっしゃいませ! Server is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: 'Something went wrong on the server',
        error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Endpoint not found'
    });
});

app.listen(PORT, () => {
    console.log(`🍣 Itamae Backend Server running on port ${PORT}`);
    console.log(`🌸 Environment: ${process.env.NODE_ENV || 'development'}`);
});

module.exports = app;
