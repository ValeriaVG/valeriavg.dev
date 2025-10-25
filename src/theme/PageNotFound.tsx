import { Meta } from "core/meta";
import { Layout } from "./Layout";

export default function PageNotFound() {
  return (
    <Layout>
      <main>
        <Meta title="Page not Found" />
        <h1>Page Not Found</h1>
        <p>This page doesn't exist.</p>
      </main>
    </Layout>)
}
