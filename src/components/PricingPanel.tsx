import { css } from "hono/css";
import { note as noteClass } from "./styles";

/**
 * The prominent pricing offer: a full-width dark panel with the current
 * price, the old price crossed out, what's included, and a call-to-action.
 *
 * Prices are single-currency strings. The current and old prices carry
 * `data-price="current"` / `data-price="old"` attributes - stable hooks for
 * a runtime script (the hono/css class names are content-hashed and shift
 * on every style edit).
 */
export function PricingPanel({
  label,
  price,
  oldPrice,
  priceSub,
  includes,
  ctaHref,
  ctaLabel,
  ctaNote,
  note,
}: {
  label?: string;
  price: string;
  oldPrice?: string;
  priceSub?: string;
  includes?: string[];
  ctaHref?: string;
  ctaLabel?: string;
  ctaNote?: string;
  note?: string;
}) {
  return (
    <div>
      <div class={styles.panel}>
        <div class={styles.main}>
          {label && <span class={styles.badge}>{label}</span>}
          <div class={styles.priceRow}>
            <span class={styles.priceNow} data-price="current">
              {price}
            </span>
            {oldPrice && (
              <span class={styles.priceWas} data-price="old">
                {oldPrice}
              </span>
            )}
          </div>
          {priceSub && <p class={styles.priceSub}>{priceSub}</p>}
        </div>
        {(includes?.length ?? 0) > 0 || (ctaHref && ctaLabel) ? (
          <div class={styles.aside}>
            {includes && includes.length > 0 && (
              <ul class={styles.list}>
                {includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            {ctaHref && ctaLabel && (
              <a class={styles.cta} href={ctaHref}>
                {ctaLabel}
              </a>
            )}
            {ctaNote && <p class={styles.ctaNote}>{ctaNote}</p>}
          </div>
        ) : null}
      </div>
      {note && <p class={noteClass}>{note}</p>}
    </div>
  );
}

const styles = {
  panel: css`
    background: #1a1a1a;
    color: #ffffff;
    border-radius: 0.75rem;
    padding: 2.5rem;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 3rem;
    margin: 0 0 1.25rem;

    @media (max-width: 640px) {
      flex-direction: column;
      align-items: stretch;
      gap: 2rem;
      padding: 2rem 1.5rem;
    }
  `,
  main: css`
    display: flex;
    flex-direction: column;
  `,
  badge: css`
    align-self: flex-start;
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: #1a1a1a;
    background: #ffffff;
    padding: 0.25rem 0.625rem;
    border-radius: 999px;
    margin: 0 0 1.25rem;
  `,
  priceRow: css`
    display: flex;
    align-items: baseline;
    gap: 1rem;
  `,
  priceNow: css`
    font-size: 3.5rem;
    font-weight: 700;
    line-height: 1;
    letter-spacing: -0.02em;

    @media (max-width: 640px) {
      font-size: 2.75rem;
    }
  `,
  priceWas: css`
    font-size: 1.5rem;
    font-weight: 600;
    color: #999999;
    text-decoration: line-through;
  `,
  priceSub: css`
    color: #cccccc;
    font-size: 0.9375rem;
    margin: 0.5rem 0 0;
  `,
  aside: css`
    display: flex;
    flex-direction: column;
    max-width: 18.75rem;

    @media (max-width: 640px) {
      max-width: none;
    }
  `,
  list: css`
    list-style: none;
    padding: 0;
    margin: 0 0 1.75rem;
    display: flex;
    flex-direction: column;
    gap: 0.625rem;

    li {
      position: relative;
      padding-left: 1.375rem;
      color: #e5e5e5;
      font-size: 0.9375rem;
    }

    li::before {
      content: "✓";
      position: absolute;
      left: 0;
      color: #ffffff;
    }
  `,
  cta: css`
    display: inline-block;
    background: #ffffff;
    color: #1a1a1a;
    font-weight: 600;
    font-size: 1.0625rem;
    text-decoration: none;
    padding: 0.875rem 1.75rem;
    border-radius: 0.375rem;
    opacity: 1;
    text-align: center;

    &:hover {
      background: #e5e5e5;
      opacity: 1;
    }

    @media (max-width: 640px) {
      width: 100%;
      box-sizing: border-box;
    }
  `,
  ctaNote: css`
    font-size: 0.8125rem;
    color: #999999;
    margin: 0.75rem 0 0;
  `,
};
