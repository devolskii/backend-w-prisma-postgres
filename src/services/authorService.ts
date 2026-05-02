import { prisma } from "../../lib/prisma";

const addAuthor = async (name: string) => {
  const newAuthor = await prisma.author.create({
    data: {
      name,
    },
  });
  return newAuthor;
};

const deleteAuthor = async (id: number) => {
  const deletedAuthor = await prisma.author.delete({
    where: { id },
    include: { books: true },
  });
  return deletedAuthor;
};

export { addAuthor, deleteAuthor };
