// server.js
// Main entry point — sets up Express, middleware, and routes

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const errorHandler = require('./middleware/errorHandler');
const deckRoutes = require('./routes/decks');
const cardRoutes = require('./routes/cards');

const app = express();
const PORT = process.env.PORT || 3000;

// --- Middleware ---
app.use(cors());                  // Allow requests from the frontend
app.use(express.json());          // Parse incoming JSON bodies

// --- Routes ---
app.use('/api/decks', deckRoutes);
app.use('/api/decks/:deckId/cards', cardRoutes);

// Health check route
app.get('/', (req, res) => {
  res.json({ status: 'Flashcard API is running' });
});

// 404 handler — must come after all valid routes
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Global error handler — must come last
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});