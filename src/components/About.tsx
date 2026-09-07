import { css } from "hono/css";
import type { PropsWithChildren } from "hono/jsx";

/**
 * A person block: the portrait floats on the left and the free-form
 * paragraphs wrap around it, continuing underneath it. Pass plain <p>
 * elements as children - spacing and color are handled by the component.
 */
export function About({
  image,
  alt,
  children,
}: PropsWithChildren<{ image?: string; alt?: string }>) {
  return (
    <div class={styles.about}>
      {image && <img src={image} alt={alt ?? ""} class={styles.image} />}
      <div class={styles.text}>{children}</div>
    </div>
  );
}

const styles = {
  about: css`
    display: flow-root;
  `,
  image: css`
    float: left;
    width: 6rem;
    border-radius: 50%;
    margin: 0.25rem 1.5rem 1rem 0;

    @media (max-width: 640px) {
      width: 4.5rem;
      margin: 0.25rem 1rem 0.75rem 0;
    }
  `,
  text: css`
    p {
      font-size: 1.0625rem;
      color: #444;
      margin: 0 0 1rem;
    }

    p:last-child {
      margin-bottom: 0;
    }
  `,
};
