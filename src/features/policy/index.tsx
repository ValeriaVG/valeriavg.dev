import { Hono } from "hono";
import RefundPolicy from "./RefundPolicy";

const app = new Hono();

app.get("/refund", (c) => c.render(<RefundPolicy />));

export default app;
