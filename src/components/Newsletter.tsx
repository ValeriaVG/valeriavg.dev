import { css } from "hono/css";
import type { PropsWithChildren } from "hono/jsx";

/**
 * Newsletter subscription, single source of truth.
 * The form is a plain POST to Buttondown's embed endpoint — no JavaScript.
 */
export const NEWSLETTER = {
  name: "ValeriaVG",
  subscribeUrl: "https://buttondown.com/api/emails/embed-subscribe/valeriavg",
  referUrl: "https://buttondown.com/refer/valeriavg",
};

/**
 * Newsletter subscribe form. The heading is a prop; the copy is passed as
 * children — free-form paragraphs and line breaks are yours to control.
 * The form itself (email field, button, Buttondown attribution) is part
 * of the mechanics.
 */
export function Newsletter({
  title,
  children,
}: PropsWithChildren<{ title: string }>) {
  return (
    <section class={styles.section}>
      <h2 class={styles.title}>{title}</h2>
      {children && <div class={styles.text}>{children}</div>}
      <form class={styles.form} action={NEWSLETTER.subscribeUrl} method="post">
        <label class={styles.label} for="newsletter-email">
          Your email
        </label>
        <input
          class={styles.email}
          id="newsletter-email"
          name="email"
          type="email"
          placeholder="you@example.com"
          autocomplete="email"
          required
        />
        <button class={styles.submit} type="submit">
          Subscribe
        </button>
      </form>
      <p class={styles.note}>
        Powered by{" "}
        <a href={NEWSLETTER.referUrl} target="_blank" rel="noopener noreferrer">
          Buttondown
        </a>
      </p>
    </section>
  );
}

const styles = {
  section: css`
    margin-top: 2.5rem;
    padding-top: 1.5rem;
    border-top: 1px solid #f0f0f0;
    text-align: left;
  `,
  title: css`
    font-size: 1.25rem;
    font-weight: 600;
    margin: 0 0 0.25rem;
  `,
  text: css`
    margin: 0.25rem 0 0;
    opacity: 0.7;
    font-size: 0.875rem;
    line-height: 1.5;

    p {
      margin: 0;
    }
    p + p {
      margin-top: 0.25rem;
    }
  `,
  form: css`
    display: flex;
    gap: 0.5rem;
    margin-top: 1rem;
    @media (max-width: 640px) {
      flex-direction: column;
      align-items: stretch;
    }
  `,
  label: css`
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
    border: 0;
  `,
  email: css`
    padding: 0.5rem 0.75rem;
    border: 1px solid #e5e5e5;
    border-radius: 0.25rem;
    font-size: 0.9375rem;
    font-family: inherit;
    flex: 1;
    max-width: 20rem;
    &:focus {
      outline: none;
      border-color: #1a1a1a;
    }
    @media (max-width: 640px) {
      max-width: none;
    }
  `,
  submit: css`
    padding: 0.5rem 1.5rem;
    background: #1a1a1a;
    color: white;
    border: none;
    border-radius: 0.25rem;
    font-size: 0.9375rem;
    font-family: inherit;
    cursor: pointer;
    &:hover {
      opacity: 0.85;
    }
  `,
  note: css`
    font-size: 0.75rem;
    opacity: 0.5;
    margin-top: 0.75rem;
    a {
      color: inherit;
    }
  `,
};
