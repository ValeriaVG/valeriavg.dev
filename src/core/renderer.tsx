import { jsxRenderer } from "hono/jsx-renderer";
import type { PropsWithChildren } from "hono/jsx";
import { Layout } from "theme/Layout";

export const renderPage = ({ children }: PropsWithChildren) => {
  return <Layout>{children}</Layout>;
};

export default jsxRenderer(renderPage);
