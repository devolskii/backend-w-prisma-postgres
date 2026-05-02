import { Request, Response } from "express";
import asyncWrapper from "../middleware/async";
import {
  addBook,
  getAllBooks,
  getBookById,
  updateBook,
  deleteBook,
} from "../services/bookService";

const addBookController = asyncWrapper(async (req: Request, res: Response) => {
  const { title, publishedDate, authorId } = req.body;
  const newBook = await addBook(
    title,
    new Date(publishedDate),
    parseInt(authorId),
  );
  res.status(201).json(newBook);
});

const getAllBooksController = asyncWrapper(
  async (req: Request, res: Response) => {
    const books = await getAllBooks();
    res.status(200).json(books);
  },
);
const getBookByIdController = asyncWrapper(
  async (req: Request<{ id: string }>, res: Response) => {
    const id = parseInt(req.params.id);
    const book = await getBookById(id);
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }
    res.status(200).json(book);
  },
);
const updateBookController = asyncWrapper(
  async (req: Request<{ id: string }>, res: Response) => {
    const { title } = req.body;
    const book = await updateBook(parseInt(req.params.id), title);
    if (!book) {
      return res.status(404).json({ message: "Book Does Not Exist" });
    }
    res.json(book);
  },
);
const deleteBookController = asyncWrapper(
  async (req: Request<{ id: string }>, res: Response) => {
    const id = parseInt(req.params.id);
    const book = await deleteBook(id);
    if (!book) {
      return res.status(404).json({ message: "Book Does Not Exist" });
    }
    res.status(200).json({ message: `Deleted book with ${id}` });
  },
);

export {
  addBookController,
  getAllBooksController,
  getBookByIdController,
  updateBookController,
  deleteBookController,
};
