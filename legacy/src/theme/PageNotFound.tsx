import { Meta } from "core/meta";
import { css } from "hono/css";
import { Layout } from "./Layout";

export default function PageNotFound() {
  return (
    <Layout>
      <main class={styles.main}>
        <Meta title="Page not Found" />
        <div class={styles.content}>
          <div class={styles.errorCode}>404</div>
          <h1 class={styles.title}>Page Not Found</h1>
          <p class={styles.description}>
            The page you're looking for doesn't exist or has been moved.
          </p>
          <div class={styles.actions}>
            <a href="/" class={styles.primaryButton}>
              Go Home
            </a>
            <a href="/blog" class={styles.secondaryButton}>
              Read the Blog
            </a>
          </div>
        </div>
      </main>
    </Layout>
  );
}

const styles = {
  main: css`
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: calc(100vh - 300px);
    padding: 3rem 1.5rem;

    @media (max-width: 640px) {
      padding: 2rem 1rem;
    }
  `,
  content: css`
    text-align: center;
    max-width: 40rem;
  `,
  errorCode: css`
    font-size: 8rem;
    font-weight: 700;
    line-height: 1;
    margin: 0 0 1rem;
    opacity: 0.1;
    letter-spacing: -0.02em;

    @media (max-width: 640px) {
      font-size: 6rem;
    }
  `,
  title: css`
    font-size: 2.25rem;
    font-weight: 600;
    margin: 0 0 1.25rem;
    letter-spacing: -0.015em;
    line-height: 1.2;

    @media (max-width: 640px) {
      font-size: 1.75rem;
    }
  `,
  description: css`
    font-size: 1.125rem;
    line-height: 1.7;
    margin: 0 0 2.5rem;
    opacity: 0.7;

    @media (max-width: 640px) {
      font-size: 1rem;
      margin: 0 0 2rem;
    }
  `,
  actions: css`
    display: flex;
    gap: 1rem;
    justify-content: center;
    flex-wrap: wrap;

    @media (max-width: 640px) {
      flex-direction: column;
      gap: 0.75rem;
    }
  `,
  primaryButton: css`
    display: inline-block;
    padding: 0.875rem 1.75rem;
    background: #1a1a1a;
    color: #fff;
    text-decoration: none;
    border-radius: 0.375rem;
    font-weight: 500;
    transition: all 0.2s ease;
    opacity: 1;
    font-size: 1rem;

    &:hover {
      opacity: 0.9;
      transform: translateY(-1px);
    }
  `,
  secondaryButton: css`
    display: inline-block;
    padding: 0.875rem 1.75rem;
    background: transparent;
    color: inherit;
    text-decoration: none;
    border: 1.5px solid #e5e5e5;
    border-radius: 0.375rem;
    font-weight: 500;
    transition: all 0.2s ease;
    opacity: 0.75;
    font-size: 1rem;

    &:hover {
      opacity: 1;
      border-color: #1a1a1a;
      transform: translateY(-1px);
    }
  `,
};
