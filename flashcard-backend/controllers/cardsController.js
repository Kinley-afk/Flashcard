// controllers/cardsController.js
// Handles all business logic for card operations within a deck

const db = require('../models/db');

// Get all cards for a specific deck
function getCards(req, res) {
  const deckId = parseInt(req.params.deckId);
  const deck = db.prepare('SELECT * FROM decks WHERE id = ?').get(deckId);

  if (!deck) {
    return res.status(404).json({ error: 'Deck not found' });
  }

  const cards = db.prepare('SELECT * FROM cards WHERE deck_id = ? ORDER BY created_at ASC').all(deckId);
  res.json(cards);
}

// Add a card to a deck
function createCard(req, res) {
  const deckId = parseInt(req.params.deckId);
  const { question, answer } = req.body;

  // Validate inputs
  if (!question || question.trim() === '') {
    return res.status(400).json({ error: 'Question is required' });
  }
  if (!answer || answer.trim() === '') {
    return res.status(400).json({ error: 'Answer is required' });
  }

  const deck = db.prepare('SELECT * FROM decks WHERE id = ?').get(deckId);
  if (!deck) {
    return res.status(404).json({ error: 'Deck not found' });
  }

  const result = db.prepare(
    'INSERT INTO cards (deck_id, question, answer) VALUES (?, ?, ?)'
  ).run(deckId, question.trim(), answer.trim());

  const newCard = db.prepare('SELECT * FROM cards WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json(newCard);
}

// Update a card (edit question/answer)
function updateCard(req, res) {
  const cardId = parseInt(req.params.id);
  const { question, answer } = req.body;

  // Validate inputs
  if (!question || question.trim() === '') {
    return res.status(400).json({ error: 'Question is required' });
  }
  if (!answer || answer.trim() === '') {
    return res.status(400).json({ error: 'Answer is required' });
  }

  const card = db.prepare('SELECT * FROM cards WHERE id = ?').get(cardId);
  if (!card) {
    return res.status(404).json({ error: 'Card not found' });
  }

  db.prepare('UPDATE cards SET question = ?, answer = ? WHERE id = ?')
    .run(question.trim(), answer.trim(), cardId);

  const updatedCard = db.prepare('SELECT * FROM cards WHERE id = ?').get(cardId);
  res.json(updatedCard);
}

// Delete a card
function deleteCard(req, res) {
  const cardId = parseInt(req.params.id);
  const card = db.prepare('SELECT * FROM cards WHERE id = ?').get(cardId);

  if (!card) {
    return res.status(404).json({ error: 'Card not found' });
  }

  db.prepare('DELETE FROM cards WHERE id = ?').run(cardId);
  res.status(204).send();
}

module.exports = { getCards, createCard, updateCard, deleteCard };