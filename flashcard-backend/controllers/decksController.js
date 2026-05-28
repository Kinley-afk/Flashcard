// controllers/decksController.js
// Handles all business logic for deck operations

const db = require('../models/db');

// Get all decks
function getAllDecks(req, res) {
  const decks = db.prepare('SELECT * FROM decks ORDER BY created_at DESC').all();
  res.json(decks);
}

// Create a new deck
function createDeck(req, res) {
  const { name } = req.body;

  // Validate that name is provided
  if (!name || name.trim() === '') {
    return res.status(400).json({ error: 'Deck name is required' });
  }

  const result = db.prepare('INSERT INTO decks (name) VALUES (?)').run(name.trim());
  const newDeck = db.prepare('SELECT * FROM decks WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json(newDeck);
}

// Delete a deck (also deletes its cards via CASCADE)
function deleteDeck(req, res) {
  const id = parseInt(req.params.id);
  const deck = db.prepare('SELECT * FROM decks WHERE id = ?').get(id);

  if (!deck) {
    return res.status(404).json({ error: 'Deck not found' });
  }

  db.prepare('DELETE FROM decks WHERE id = ?').run(id);
  res.status(204).send();
}

module.exports = { getAllDecks, createDeck, deleteDeck };