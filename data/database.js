// Week 5: a real database, on disk. It replaces the Week 4
// hardcoded users array that lived in server memory.
const Database = require('better-sqlite3');

// Opens users.db, or creates it the first time.
const db = new Database('users.db');

// Run this once. IF NOT EXISTS makes a re-run safe.
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id       INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role     TEXT NOT NULL
  )
`);

// Seed two users, but only if the table is empty.
const count = db.prepare(
  'SELECT COUNT(*) AS n FROM users'
).get();

if (count.n === 0) {
  const insert = db.prepare(
    'INSERT INTO users (username, password, role) VALUES (?, ?, ?)'
  );
  insert.run('kamal', '1234', 'admin');
  insert.run('nimali', 'abcd', 'student');
  console.log('Database seeded with 2 users.');
}

module.exports = db;
