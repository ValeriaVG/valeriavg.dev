import { css } from "hono/css";
import type { PropsWithChildren } from "hono/jsx";

/**
 * A single emphasized line of voice - stance, promise, or positioning.
 * Rendered italic with a dark left border.
 */
export function Statement({ children }: PropsWithChildren) {
  return (
    <section class={styles.statement}>
      <p>{children}</p>
    </section>
  );
}

const styles = {
  statement: css`
    border-left: 0.25rem solid #1a1a1a;
    padding-left: 1.5rem;
    margin-top: 2.5rem;

    p {
      margin: 0;
      font-style: italic;
      font-size: 1.0625rem;
      color: #444;
    }
  `,
};
