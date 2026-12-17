import { Hono } from "hono";
import { getBook } from "../database/example-dao.js";
import { HTTPException } from "hono/http-exception";

const exampleRoutes = new Hono();

/**
 * Example Route: Get Book by ID
 */
exampleRoutes.get("/books/:id", async (c) => {
  const { id } = c.req.param();
  const book = await getBook(id);
  if (!book) throw new HTTPException(404, { message: "Book not found" });
  return c.json(book);
});

export default exampleRoutes;
