import { css } from "hono/css";

/**
 * A stack of titled points: each item renders a bold heading and a paragraph.
 */
export function FeatureList({ items }: { items: { title: string; text: string }[] }) {
  return (
    <div class={styles.items}>
      {items.map((item) => (
        <div class={styles.item} key={item.title}>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </div>
      ))}
    </div>
  );
}

const styles = {
  items: css`
    display: flex;
    flex-direction: column;
    gap: 1.75rem;
  `,
  item: css`
    h3 {
      font-size: 1.125rem;
      margin: 0 0 0.375rem;
    }

    p {
      margin: 0;
      color: #444;
    }
  `,
};
