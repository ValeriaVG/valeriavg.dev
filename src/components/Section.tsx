import { css } from "hono/css";
import type { PropsWithChildren } from "hono/jsx";

/**
 * Standard page section: consistent top spacing and an optional heading.
 * Wrap any component in a Section to give it the page rhythm.
 */
export function Section({ title, children }: PropsWithChildren<{ title?: string }>) {
  return (
    <section class={styles.section}>
      {title && <h2 class={styles.title}>{title}</h2>}
      {children}
    </section>
  );
}

const styles = {
  section: css`
    margin-top: 4rem;
  `,
  title: css`
    font-size: 1.5rem;
    margin: 0 0 1.5rem;
  `,
};
