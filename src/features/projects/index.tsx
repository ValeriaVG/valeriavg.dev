import { Hono } from "hono";
import ProjectsPage from "./ProjectsPage";

const app = new Hono();

app.get("/projects", (c) => {
  return c.render(<ProjectsPage />);
});

export default app;
