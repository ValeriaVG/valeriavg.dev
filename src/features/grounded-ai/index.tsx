import { Hono } from "hono";
import BookPage from "./BookPage";

const app = new Hono();

app.get("/", (c) => c.render(<BookPage />));

export default app;
