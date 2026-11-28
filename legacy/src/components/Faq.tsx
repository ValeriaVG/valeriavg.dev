import { css } from "hono/css";
import type { RichText } from "./types";

/**
 * A stack of question/answer pairs, separated by hairline dividers.
 * Questions render as bold sub-headings, answers as body text.
 */
export function Faq({ items }: { items: { question: string; answer: RichText }[] }) {
  return (
    <div>
      {items.map((item) => (
        <div class={styles.item} key={item.question}>
          <h3>{item.question}</h3>
          <p>{item.answer}</p>
        </div>
      ))}
    </div>
  );
}

const styles = {
  item: css`
    padding: 1.25rem 0;
    border-top: 1px solid #f0f0f0;

    &:first-child {
      padding-top: 0;
      border-top: none;
    }

    h3 {
      font-size: 1.0625rem;
      margin: 0 0 0.5rem;
    }

    p {
      margin: 0;
      color: #444;
    }
  `,
};
