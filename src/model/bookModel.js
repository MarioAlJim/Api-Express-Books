import fs from "node:fs/promises"
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DB_PATH = path.join(__dirname, "db.json");

async function readDB() {
  const data = await fs.readFile(DB_PATH, 'utf8');
  return JSON.parse(data);
}

async function writeDB(db) {
  try {
    fs.access(DB_PATH);
    fs.writeFile(DB_PATH, JSON.stringify(db, null, 2));
    return;
  } catch (err) {
      if (err.code === 'ENOENT') {
        await fs.writeFile(DB_PATH, JSON.stringify({ books: [] }, null, 2));
      } else {
        console.error('Error accessing the db:', err.message);
        throw err;
      }
  }
}



export async function getAllBooks() {
  try {
    const books = await readDB();
    return books
  } catch (err) {
    console.error('Error reading the db:', err.message);
    throw err;
  }
}

export async function findBook(id) {
    try {
        const data = await readDB();
        if (!Number.isInteger(id) || id <= 0) {
          throw new Error('book ID must be a positive integer');
        } 
        return data.books.find((book) => book.id === id);
    } catch (err) {
        console.error('Error finding a book:', err.message);
        throw err;
  }
}

export async function addBook(newBook) {
  try {
    const db = await readDB();
    const maxId = db.books.length > 0 
      ? Math.max(...db.books.map(b => b.id)) 
      : 0;
    const bookWithId = { id: maxId + 1, ...newBook };
    db.books.push(bookWithId);
    await writeDB(db);
    return bookWithId; 
  } catch(err) {
    console.error('Error adding a book:', err.message);
    throw err;
  }
}

export async function updateBook(id, updatedBook) {
  try {
    const data = await getAllBooks();
    const index = data.books.findIndex(b => b.id === id);
    if (index === -1) {
      return false;
    }
    data.books[index] = { ...data.books[index], ...updatedBook };
    await writeDB(data);
    return true;
  } catch (err) {
    console.error('Error al actualizar libro:', err.message);
    throw err;
  }
}

// export async function deleteBook(id) {
//   try {
//     const books = await getAllBooks();
//     const filtered = books.filter(b => b.id !== id);
//     if (books.length === filtered.length) throw new Error('Libro no encontrado');
//     await fs.writeFile(DB_PATH, JSON.stringify(filtered, null, 2));
//     return true;
//   } catch (err) {
//     console.error('Error al eliminar libro:', err.message);
//     throw err;
//   }
// }

//     try {
//         const data = await fs.readFile(DB_PATH, 'utf8');
//         let books = JSON.parse(data);

//     } catch (err) {
//         console.log("Error modifying the book")
//         throw error
//     }
// }

// async function test() {
//     try {
//         const books = await getAllBooks();
//         const book = await findBook(1)
//         console.log(books);
//         console.log(book)
//     } catch (err) {
//         console.log(err)
//     }

//     try {
//         const book = {
//             id: 3,
//             name: 'Bajo la rueda',
//             author: 'undefined',
//             year: 2001
//             };
//         const res = await addBook(book)
//         console.log(res)
//     } catch (err) {
//         console.error (err)
//     }
// }

// test();


