import { css } from "hono/css";
import { button } from "components/styles";

/**
 * Above-the-fold book hero: cover on the left (stacks on mobile), title,
 * subtitle, preorder call-to-action and a price/benefit block on the
 * right. Copy comes entirely from props.
 */
export default function BookHero({
  cover,
  coverAlt,
  title,
  subtitle,
  subtitlePunch,
  ctaHref,
  ctaLabel,
  price,
  oldPrice,
  priceBadge,
  benefits,
}: {
  cover: string;
  coverAlt: string;
  title: string;
  subtitle: string;
  subtitlePunch?: string;
  ctaHref?: string;
  ctaLabel?: string;
  price?: string;
  oldPrice?: string;
  priceBadge?: string;
  benefits?: string[];
}) {
  return (
    <section class={styles.hero}>
      <img class={styles.cover} src={cover} alt={coverAlt} />
      <div class={styles.content}>
        <h1 class={styles.title}>{title}</h1>
        <p class={styles.subtitle}>
          {subtitle}
          {subtitlePunch && <span class={styles.subtitlePunch}>{subtitlePunch}</span>}
        </p>
        {ctaHref && ctaLabel && (
          <a class={button} href={ctaHref}>
            {ctaLabel}
          </a>
        )}
        {price && (
          <div class={styles.priceRow}>
            <span class={styles.priceGroup}>
              <span class={styles.price} data-price="current">
                {price}
              </span>
              {oldPrice && (
                <span class={styles.priceOld} data-price="old">
                  {oldPrice}
                </span>
              )}
            </span>
            {priceBadge && <span class={styles.priceBadge}>{priceBadge}</span>}
          </div>
        )}
        {benefits && benefits.length > 0 && (
          <ul class={styles.benefits}>
            {benefits.map((benefit) => (
              <li key={benefit}>{benefit}</li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

const styles = {
  hero: css`
    display: flex;
    align-items: flex-start;
    gap: 2.5rem;
    padding: 2.5rem 0 1rem;

    @media (max-width: 640px) {
      flex-direction: column;
      gap: 1.5rem;
      padding-top: 1.5rem;
    }
  `,
  cover: css`
    width: 15rem;
    flex-shrink: 0;

    @media (max-width: 640px) {
      width: 9rem;
      align-self: center;
    }
  `,
  content: css`
    flex: 1;
    min-width: 0;
  `,
  title: css`
    font-size: 2.25rem;
    line-height: 1.15;
    letter-spacing: -0.01em;
    margin: 0 0 0.75rem;

    @media (max-width: 640px) {
      font-size: 1.75rem;
    }
  `,
  subtitle: css`
    font-size: 1.3125rem;
    color: #666;
    margin: 0 0 1.5rem;

    @media (max-width: 640px) {
      margin-bottom: 1.25rem;
    }
  `,
  subtitlePunch: css`
    display: block;
    margin-top: 0.75rem;
  `,
  priceRow: css`
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0.75rem;
    margin-top: 1.25rem;

    @media (max-width: 640px) {
      width: 100%;
      justify-content: space-between;
    }
  `,
  priceGroup: css`
    display: inline-flex;
    align-items: baseline;
    gap: 0.75rem;
  `,
  price: css`
    font-size: 1.5rem;
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1;
    color: #1a1a1a;
  `,
  priceOld: css`
    font-size: 1.0625rem;
    font-weight: 600;
    color: #999999;
    text-decoration: line-through;
  `,
  priceBadge: css`
    align-self: center;
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: #444;
    background: #f0f0f0;
    padding: 0.25rem 0.625rem;
    border-radius: 999px;
  `,
  benefits: css`
    list-style: none;
    padding: 0;
    margin: 1rem 0 0;
    display: flex;
    flex-direction: column;
    gap: 0.375rem;

    li {
      position: relative;
      padding-left: 1.375rem;
      color: #444;
      font-size: 0.9375rem;
    }

    li::before {
      content: "✓";
      position: absolute;
      left: 0;
      color: #1a1a1a;
    }
  `,
};
