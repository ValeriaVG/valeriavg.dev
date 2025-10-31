import { Hono } from "hono";
import Resume from "./Resume";

const app = new Hono();

app.get("/cv", async (c) => {
    return c.render(Resume());
});

export default app;
