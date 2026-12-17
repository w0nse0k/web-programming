import { serve } from "@hono/node-server";
import { Hono } from "hono";
import "./database/connection-pool.js";
import bookRoutes from "./routes/book-routes.js";
import { logger } from "hono/logger";
import exampleRoutes from "./routes/example-routes.js";

const app = new Hono();

app.use(logger());
app.route("/api/books", bookRoutes);
app.route("/api/example", exampleRoutes);

app.get("/api", (c) => {
  return c.text("Hono Rest API Service");
});

serve(app);
