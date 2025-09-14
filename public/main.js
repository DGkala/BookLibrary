async function fetchBooks() {
  const res = await fetch('/books');
  const books = await res.json();
  const tbody = document.querySelector('#books-table tbody');
  tbody.innerHTML = '';
  books.forEach(book => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td><input value="${book.title}" onchange="updateBook(${book.id}, this.value, 'title')"></td>
      <td><input value="${book.author}" onchange="updateBook(${book.id}, this.value, 'author')"></td>
      <td><input value="${book.genre}" onchange="updateBook(${book.id}, this.value, 'genre')"></td>
      <td><button onclick="deleteBook(${book.id})">Delete</button></td>
    `;
    tbody.appendChild(row);
  });
}

async function addBook() {
  const title = document.getElementById('title').value;
  const author = document.getElementById('author').value;
  const genre = document.getElementById('genre').value;
  await fetch('/books', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, author, genre })
  });
  fetchBooks();
}

async function deleteBook(id) {
  await fetch(`/books/${id}`, { method: 'DELETE' });
  fetchBooks();
}

async function updateBook(id, value, field) {
  const res = await fetch(`/books`);
  const books = await res.json();
  const book = books.find(b => b.id === id);
  const updated = { ...book, [field]: value };
  await fetch(`/books/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updated)
  });
}

fetchBooks();