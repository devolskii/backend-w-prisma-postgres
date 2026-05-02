import express from "express";
import authorRoutes from "./routes/author";
import bookRoutes from "./routes/book";
const app = express();
app.use(express.json());
app.use("/api/author", authorRoutes);
app.use("/api/book", bookRoutes);
export default app;
