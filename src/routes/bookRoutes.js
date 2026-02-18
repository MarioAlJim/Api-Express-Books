import express from 'express';
import { getBooks, findBookById, createBook, updateBookById } from "../controllers/bookControllers.js";

const router = express.Router();

router.get('/', getBooks);
router.get('/:id', findBookById);
router.post('/add', createBook);
router.put('/update/:id', updateBookById);

export default router;
