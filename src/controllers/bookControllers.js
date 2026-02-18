// controllers/bookController.js
import { getAllBooks, findBook, addBook, updateBook } from '../model/bookModel.js';

export async function getBooks(req, res) {
  try {
    const books = await getAllBooks();
    res.status(200).json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function findBookById(req, res) {
    const id = parseInt(req.params.id)
    if (id <= 0) {
      return res.status(400).json({error: "Invalid book ID"})
    }
    try {
        const book = await findBook(id)
        if (!book) {
          return res.status(404).json({error: "Book not found"})
        }
        res.status(200).json(book);
    } catch (err) {
        res.status(500).json({ error: err.message });
  }
}

export async function createBook(req, res) {
  const newBook = req.body;
  if (!newBook.name || !newBook.author) {
    return res.status(400).json({ error: "Needed fields" });
  }
  try {
    const result = await addBook(newBook);
    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({ error: "Internal server error" });
  }
}

export async function updateBookById(req, res) {
  const id = parseInt(req.params.id);
  const updatedBook = req.body;
  if (id <= 0) {
    return res.status(400).json({ error: "Invalid book ID" });
  }
  try {
    const success = await updateBook(id, updatedBook);
    if (!success) {
      return res.status(404).json({ error: "Book not found" });
    }
    res.status(200).json({ message: "Book updated successfully" });
  } catch (err) {
    res.status(500).json({ error: "Internal server error" });
  }
} 
