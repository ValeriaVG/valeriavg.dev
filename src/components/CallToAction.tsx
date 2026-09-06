import { css } from "hono/css";
import { button, ctaNote as ctaNoteClass } from "./styles";

/**
 * Closing call-to-action band: heading, paragraph, button, small print.
 * Use once per page, at the end.
 */
export function CallToAction({
  title,
  text,
  ctaHref,
  ctaLabel,
  ctaNote,
}: {
  title: string;
  text?: string;
  ctaHref?: string;
  ctaLabel?: string;
  ctaNote?: string;
}) {
  return (
    <section class={styles.cta}>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
      {ctaHref && ctaLabel && (
        <a class={button} href={ctaHref}>
          {ctaLabel}
        </a>
      )}
      {ctaNote && <p class={ctaNoteClass}>{ctaNote}</p>}
    </section>
  );
}

const styles = {
  cta: css`
    margin-top: 4.5rem;
    padding-top: 2.5rem;
    border-top: 1px solid #f0f0f0;

    h2 {
      font-size: 1.75rem;
      margin: 0 0 1rem;
    }

    p {
      color: #444;
      margin: 0 0 1.5rem;
      max-width: 34rem;
    }

    @media (max-width: 640px) {
      h2 {
        font-size: 1.5rem;
      }
    }
  `,
};
