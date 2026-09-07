import { css } from "hono/css";
import { Meta, SITE_URL } from "core/meta";
import { BOOK } from "features/grounded-ai/config";

export default function RefundPolicy() {
  return (
    <main>
      <Meta
        title="Refund policy"
        description="Refund policy for Grounded AI For Software Developers preorders: eligible for a full refund, returns accepted within 60 days of delivery."
        canonical={`${SITE_URL}${BOOK.refundPolicyUrl}`}
      />

      <a class={styles.back} href={BOOK.path}>
        ← Back to the book
      </a>
      <h1 class={styles.title}>Refund policy</h1>

      <div class={styles.prose}>
        <p>This policy applies to preorders of {BOOK.title} placed through this site.</p>
        <p class={styles.policy}>
          Eligible for a full refund. Returns accepted within 60 days of delivery.
        </p>

        <h2>Preorders</h2>
        <p>
          The book will be available on or before {BOOK.shipBy}. If it doesn't, you get a full refund, no
          questions asked.
        </p>
        <p>You can cancel your preorder for a full refund any time before shipping.</p>

        <h2>Requesting a refund</h2>
        <p>
          To request a refund, contact{" "}
          <a href="mailto:mail@valeriavg.dev">mail@valeriavg.dev</a>.
        </p>
      </div>
    </main>
  );
}

const styles = {
  back: css`
    display: inline-block;
    margin-top: 2.5rem;
    font-size: 0.9375rem;
    text-decoration: none;
  `,
  title: css`
    font-size: 2.25rem;
    line-height: 1.15;
    letter-spacing: -0.01em;
    margin: 0 0 2rem;

    @media (max-width: 640px) {
      font-size: 1.75rem;
    }
  `,
  prose: css`
    p {
      font-size: 1.0625rem;
      color: #444;
      margin: 0 0 1rem;
    }

    p:last-child {
      margin-bottom: 0;
    }

    h2 {
      font-size: 1.375rem;
      margin: 2rem 0 1rem;
    }
  `,
  policy: css`
    font-size: 1.125rem;
    color: #1a1a1a;
  `,
};
