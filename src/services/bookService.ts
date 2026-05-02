import { prisma } from "../../lib/prisma";

const addBook = async (
  title: string,
  publishedDate: Date,
  authorId: number,
) => {
  const newBook = await prisma.book.create({
    data: {
      title,
      publishedDate,
      author: {
        connect: { id: authorId },
      },
    },
    include: { author: true },
  });
  return newBook;
};

const getAllBooks = async () => {
  const books = await prisma.book.findMany({
    include: { author: true },
  });
  return books;
};

const getBookById = async (id: number) => {
  const book = await prisma.book.findUnique({
    where: { id },
    include: { author: true },
  });
  return book;
};

const updateBook = async (id: number, newTitle: string) => {
  const updatedBook = await prisma.$transaction(async (prisma) => {
    const book = await getBookById(id);
    if (book) {
      return prisma.book.update({
        where: { id },
        data: { title: newTitle },
        include: { author: true },
      });
    } else return book;
  });
  return updatedBook;
};

const deleteBook = async (id: number) => {
  const deletedBook = await prisma.book.delete({
    where: { id },
    include: { author: true },
  });
  return deletedBook;
};

export { addBook, getAllBooks, getBookById, updateBook, deleteBook };
