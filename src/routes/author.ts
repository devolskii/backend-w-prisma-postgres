import express from "express";
import {
  addAuthorController,
  deleteAUthorController,
} from "../controllers/authors";

const authorRoutes = express.Router();

authorRoutes.route("/").post(addAuthorController);
authorRoutes.route("/:id").delete(deleteAUthorController);

export default authorRoutes;
