import { css } from "hono/css";

/**
 * Side-by-side mini-lists, e.g. "what it is / what it isn't".
 * Two columns on desktop, one per row on small screens; the grid adapts
 * to the number of columns passed in.
 */
export function Comparison({
  columns,
}: {
  columns: { title: string; items: string[] }[];
}) {
  return (
    <div class={styles.grid}>
      {columns.map((column) => (
        <div key={column.title}>
          <h3 class={styles.columnTitle}>{column.title}</h3>
          <ul class={styles.list}>
            {column.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

const styles = {
  grid: css`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
    gap: 2.5rem;

    @media (max-width: 640px) {
      grid-template-columns: 1fr;
      gap: 2rem;
    }
  `,
  columnTitle: css`
    font-size: 0.8125rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: #666;
    margin: 0 0 0.75rem;
  `,
  list: css`
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;

    li {
      position: relative;
      padding-left: 1.25rem;
      color: #444;
    }

    li::before {
      content: "·";
      position: absolute;
      left: 0.25rem;
      color: #999;
    }
  `,
};
