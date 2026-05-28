// routes/cards.js
// Defines all URL routes for card operations within a deck

const express = require('express');
const router = express.Router({ mergeParams: true }); // mergeParams lets us access deckId
const { getCards, createCard, updateCard, deleteCard } = require('../controllers/cardsController');

router.get('/', getCards);           // GET /api/decks/:deckId/cards
router.post('/', createCard);         // POST /api/decks/:deckId/cards
router.put('/:id', updateCard);       // PUT /api/decks/:deckId/cards/:id
router.delete('/:id', deleteCard);    // DELETE /api/decks/:deckId/cards/:id

module.exports = router;