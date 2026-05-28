// models/db.js
// Sets up the SQLite database connection and creates tables on first run

const Database = require('better-sqlite3');
const path = require('path');

// Create or open the database file
const db = new Database(path.join(__dirname, '../flashcards.db'));

// Enable WAL mode for better performance
db.pragma('journal_mode = WAL');

// SQLite disables foreign keys by default — turn them on so CASCADE delete works
db.pragma('foreign_keys = ON');

// Create the decks table
db.exec(`
  CREATE TABLE IF NOT EXISTS decks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    created_at TEXT DEFAULT (datetime('now'))
  )
`);

// Create the cards table with a foreign key to decks
db.exec(`
  CREATE TABLE IF NOT EXISTS cards (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    deck_id INTEGER NOT NULL,
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    created_at TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (deck_id) REFERENCES decks(id) ON DELETE CASCADE
  )
`);

// Seed a default deck so DECK_ID=1 always exists on first run
const existingDeck = db.prepare('SELECT id FROM decks LIMIT 1').get();
if (!existingDeck) {
  db.prepare("INSERT INTO decks (name) VALUES ('My Flashcards')").run();
}

module.exports = db;