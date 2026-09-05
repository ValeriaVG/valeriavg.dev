import { css } from "hono/css";
import type { PropsWithChildren } from "hono/jsx";

/**
 * A person block: optional portrait on the left, free-form paragraphs
 * on the right. Pass plain <p> elements as children - spacing and color
 * are handled by the component.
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
    display: flex;
    gap: 1.5rem;
    align-items: flex-start;

    @media (max-width: 640px) {
      flex-direction: column;
    }
  `,
  image: css`
    width: 6rem;
    border-radius: 50%;
    flex-shrink: 0;

    @media (max-width: 640px) {
      width: 5rem;
    }
  `,
  text: css`
    p {
      color: #444;
      margin: 0 0 1rem;
    }

    p:last-child {
      margin-bottom: 0;
    }
  `,
};
