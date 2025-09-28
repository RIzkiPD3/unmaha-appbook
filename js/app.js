// Key untuk LocalStorage
const STORAGE_KEY = "books";

// Ambil semua buku dari LocalStorage
function getBooks() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

// Simpan array buku ke LocalStorage
function saveBooks(books) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
}

// Tambah buku baru
function addBook(judul, penulis, tahun, cover, sinopsis) {
  const books = getBooks();
  const newBook = {
    id: Date.now(), // unik ID
    judul,
    penulis,
    tahun,
    cover,
    sinopsis,
  };
  books.push(newBook);
  saveBooks(books);
  return newBook;
}

// Edit buku berdasarkan id
function editBook(id, updatedData) {
  const books = getBooks();
  const index = books.findIndex((b) => b.id === id);
  if (index !== -1) {
    books[index] = { ...books[index], ...updatedData };
    saveBooks(books);
    return books[index];
  }
  return null;
}

// Hapus buku berdasarkan id
function deleteBook(id) {
  let books = getBooks();
  books = books.filter((b) => b.id !== id);
  saveBooks(books);
  return books;
}

// Cari 1 buku berdasarkan id
function getBookById(id) {
  const books = getBooks();
  return books.find((b) => b.id === id) || null;
}
