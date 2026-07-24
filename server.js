const express = require('express');
const jwt = require('jsonwebtoken');
const db = require('./data/database');
const { verifyToken, SECRET_KEY } = require('./middleware/auth');

const app = express();
const PORT = 3000;

// 1. MIDDLEWARE: unpack JSON bodies sent in POST requests.
app.use(express.json());

// Serve the frontend in /public — visiting http://localhost:3000
// now loads a page instead of "Cannot GET /".
app.use(express.static('public'));

// 2. Week 3 mock data: books still live in memory — only
// users moved onto the database this week.
let books = [
  { id: 1, title: 'Harry Potter' },
  { id: 2, title: 'Lord of the Rings' }
];

// 3. GET ROUTE: Read the books
app.get('/api/books', (req, res) => {
  res.json(books);
});

// 4. POST ROUTE: Create a new book
app.post('/api/books', (req, res) => {
  const newBook = req.body;
  books.push(newBook);
  res.send('Book added successfully!');
});

// 5. LOGIN — Week 4's route, now asking the Week 5 database
// instead of an in-memory array.
app.post('/login', (req, res) => {
  // Guard: Express 5 makes req.body undefined when no body
  // is sent, so check before reading it or the app crashes.
  if (!req.body || !req.body.username || !req.body.password) {
    return res.status(400).json({
      message: 'Username and password are required.'
    });
  }

  const { username, password } = req.body;

  // Ask the database for ONE row with this username.
  const foundUser = db
    .prepare('SELECT * FROM users WHERE username = ?')
    .get(username);

  if (!foundUser || foundUser.password !== password) {
    return res.status(401).json({
      message: 'Invalid username or password.'
    });
  }

  // Make the wristband. Note: no password in the payload.
  const token = jwt.sign(
    { id: foundUser.id, username: foundUser.username, role: foundUser.role },
    SECRET_KEY,
    { expiresIn: '1h' }
  );

  res.json({ message: 'Login successful!', token: token });
});

// 6. REGISTER — Week 5's new route. INSERTs a row; the UNIQUE
// constraint on username turns a duplicate into a clean 409.
app.post('/register', (req, res) => {
  if (!req.body || !req.body.username || !req.body.password) {
    return res.status(400).json({
      message: 'Username and password are required.'
    });
  }

  const { username, password } = req.body;
  try {
    const result = db
      .prepare(
        'INSERT INTO users (username, password, role) VALUES (?, ?, ?)'
      )
      .run(username, password, 'student');
    res.status(201).json({
      message: 'User created!', id: result.lastInsertRowid
    });
  } catch (error) {
    return res.status(409).json({
      message: 'That username is already taken.'
    });
  }
});

// 7. DASHBOARD — the protected route from Week 4. verifyToken
// runs first; only a good token lets the request through.
app.get('/dashboard', verifyToken, (req, res) => {
  res.json({
    message: `Welcome, ${req.user.username}!`,
    yourRole: req.user.role
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
