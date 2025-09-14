const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// GET όλα τα βιβλία
app.get('/books', async (req, res) => {
  const result = await db.query('SELECT * FROM books ORDER BY id DESC');
  res.json(result.rows);
});

// POST νέο βιβλίο
app.post('/books', async (req, res) => {
  const { title, author, genre } = req.body;
  const result = await db.query(
    'INSERT INTO books (title, author, genre) VALUES ($1, $2, $3) RETURNING *',
    [title, author, genre]
  );
  res.json(result.rows[0]);
});

// DELETE βιβλίο
app.delete('/books/:id', async (req, res) => {
  const { id } = req.params;
  await db.query('DELETE FROM books WHERE id = $1', [id]);
  res.json({ success: true });
});

// PUT επεξεργασία βιβλίου
app.put('/books/:id', async (req, res) => {
  const { id } = req.params;
  const { title, author, genre } = req.body;
  const result = await db.query(
    'UPDATE books SET title = $1, author = $2, genre = $3 WHERE id = $4 RETURNING *',
    [title, author, genre, id]
  );
  res.json(result.rows[0]);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});