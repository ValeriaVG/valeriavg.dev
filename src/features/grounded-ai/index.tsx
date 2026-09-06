import { Hono } from "hono";
import BookPage from "./BookPage";

const app = new Hono();

app.get("/", (c) =>
  // @ts-expect-error Hono jsxRenderer passes second arg to renderer callback
  c.render(<BookPage />, { hideBanner: true }),
);

export default app;
