import { Request, Response } from "express";
import asyncWrapper from "../middleware/async";
import { addAuthor, deleteAuthor } from "../services/authorService";

const addAuthorController = asyncWrapper(
  async (req: Request, res: Response) => {
    const { name } = req.body;
    const author = await addAuthor(name);
    res.status(201).json(author);
  },
);

const deleteAUthorController = asyncWrapper(
  async (req: Request<{ id: string }>, res: Response) => {
    const id = parseInt(req.params.id);
    const author = await deleteAuthor(id);
    if (!author) {
      return res.status(404).json({ message: "Book Does Not Exist" });
    }
    res.json(author);
  },
);

export { addAuthorController, deleteAUthorController };
