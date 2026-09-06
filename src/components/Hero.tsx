import { css } from "hono/css";
import { button, ctaNote as ctaNoteClass } from "./styles";
import type { RichText } from "./types";

/**
 * Page hero: kicker, main headline, lead paragraph and a call-to-action.
 * Use once per page, at the top.
 */
export function Hero({
  kicker,
  title,
  lede,
  ctaHref,
  ctaLabel,
  ctaNote,
}: {
  kicker?: string;
  title: string;
  lede?: RichText;
  ctaHref?: string;
  ctaLabel?: string;
  ctaNote?: string;
}) {
  return (
    <section class={styles.hero}>
      {kicker && <p class={styles.kicker}>{kicker}</p>}
      <h1 class={styles.title}>{title}</h1>
      {lede && <p class={styles.lede}>{lede}</p>}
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
  hero: css`
    padding: 2.5rem 0 1rem;
  `,
  kicker: css`
    text-transform: uppercase;
    letter-spacing: 0.08em;
    font-size: 0.8125rem;
    font-weight: 600;
    color: #666;
    margin: 0 0 1.5rem;
  `,
  title: css`
    font-size: 2.375rem;
    line-height: 1.15;
    letter-spacing: -0.01em;
    margin: 0 0 1.5rem;

    @media (max-width: 640px) {
      font-size: 1.875rem;
    }
  `,
  lede: css`
    font-size: 1.1875rem;
    line-height: 1.55;
    color: #444;
    margin: 0 0 2rem;

    @media (max-width: 640px) {
      font-size: 1.0625rem;
    }
  `,
};
