import { jsxRenderer } from "hono/jsx-renderer";
import type { PropsWithChildren } from "hono/jsx";
import { Layout } from "theme/Layout";

export const renderPage = ({
  children,
  hideHeader,
  hideBanner,
}: PropsWithChildren<{ hideHeader?: boolean; hideBanner?: boolean }>) => {
  return <Layout hideHeader={hideHeader} hideBanner={hideBanner}>{children}</Layout>;
};

export default jsxRenderer(renderPage);
