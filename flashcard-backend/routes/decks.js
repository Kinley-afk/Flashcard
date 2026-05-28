// routes/decks.js
// Defines all URL routes for deck operations

const express = require('express');
const router = express.Router();
const { getAllDecks, createDeck, deleteDeck } = require('../controllers/decksController');

router.get('/', getAllDecks);         // GET /api/decks
router.post('/', createDeck);         // POST /api/decks
router.delete('/:id', deleteDeck);    // DELETE /api/decks/:id

module.exports = router;
