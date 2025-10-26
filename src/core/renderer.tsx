import { jsxRenderer } from "hono/jsx-renderer";
import type { PropsWithChildren } from "hono/jsx";
import { Layout } from "theme/Layout";

export const renderPage = ({ children, hideHeader }: PropsWithChildren<{ hideHeader?: boolean }>) => {
  return <Layout hideHeader={hideHeader}>{children}</Layout>;
};

export default jsxRenderer(renderPage);
