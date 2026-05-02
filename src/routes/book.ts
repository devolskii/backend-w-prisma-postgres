import express from "express";
import {
  addBookController,
  getAllBooksController,
  getBookByIdController,
  updateBookController,
  deleteBookController,
} from "../controllers/books";

const bookRoutes = express.Router();

bookRoutes.route("/").get(getAllBooksController).post(addBookController);
bookRoutes
  .route("/:id")
  .get(getBookByIdController)
  .patch(updateBookController)
  .delete(deleteBookController);

export default bookRoutes;
