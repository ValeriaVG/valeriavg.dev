import { css } from "hono/css";
import { note } from "./styles";

/**
 * A list the reader should recognize themselves in. Items render with
 * an em-dash marker.
 */
export function Checklist({ items, note }: { items: string[]; note?: string }) {
  return (
    <>
      <ul class={styles.checklist}>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {note && <p class={note}>{note}</p>}
    </>
  );
}

const styles = {
  checklist: css`
    list-style: none;
    padding: 0;
    margin: 0 0 1.25rem;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;

    li {
      position: relative;
      padding-left: 1.5rem;
    }

    li::before {
      content: "—";
      position: absolute;
      left: 0;
      color: #999;
    }
  `,
};
