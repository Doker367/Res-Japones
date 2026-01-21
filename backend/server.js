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
const allowedOrigins = [
    process.env.FRONTEND_URL,
    'http://localhost:5173',
    'http://192.168.100.132'
    // Agrega aquí la URL de producción o cualquier otro origen que necesites
].filter(Boolean);

app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.indexOf(origin) !== -1) {
            callback(null, true);
        } else {
            callback(new Error('La política de CORS no permite acceso desde este origen.'));
        }
    },
    credentials: true
}));


// Logger para depuración
app.use((req, res, next) => {
    console.log(`[Request Logger] Method: ${req.method}, Path: ${req.originalUrl}`);
    next();
});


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
