import { css } from "hono/css";
import { note } from "./styles";

/**
 * A pull-quote with attribution, e.g. a customer testimonial.
 */
export function Testimonial({
  quote,
  cite,
  note,
}: {
  quote: string;
  cite?: string;
  note?: string;
}) {
  return (
    <>
      <blockquote class={styles.quote}>
        <p>{quote}</p>
        {cite && <cite>{cite}</cite>}
      </blockquote>
      {note && <p class={note}>{note}</p>}
    </>
  );
}

const styles = {
  quote: css`
    margin: 0 0 1.25rem;
    border-left: 0.25rem solid #1a1a1a;
    padding-left: 1.5rem;

    p {
      font-size: 1.375rem;
      font-style: italic;
      line-height: 1.4;
      color: #1a1a1a;
      margin: 0 0 0.5rem;
    }

    cite {
      font-size: 0.9375rem;
      color: #666;
      font-style: normal;
    }
  `,
};
