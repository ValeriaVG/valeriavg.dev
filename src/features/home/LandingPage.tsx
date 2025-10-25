import { Meta } from "core/meta";
import { css } from "hono/css";
import type { Article } from "types";

export default function LandingPage({
  recentArticles,
}: {
  recentArticles: Omit<Article, "content">[];
}) {
  return (
    <main class={styles.main}>
      <Meta
        title="Valeria Viana Gusmao - Tech Advisory & Software Engineering"
        description="Empathetic tech advisory and software engineering expertise. Helping teams navigate frontend, backend, and everything in between with practical guidance."
      />

      {/* Hero Section */}
      <section class={styles.hero}>
        <div class={styles.heroContent}>
          <div class={styles.heroImageWrapper}>
            <img
              src="/valeria.png"
              alt="Valeria Viana Gusmao"
              class={styles.heroImage}
            />
          </div>
          <div class={styles.heroText}>
            <div class={styles.heroGreeting}>Hi, I'm Valeria</div>
            <h1 class={styles.heroTitle}>
              Tech advisory for teams who value clarity over complexity
            </h1>
            <p class={styles.heroSubtitle}>
              I help navigate technical challenges, architecture decisions, and engineering practices
              with practical, empathetic guidance. From frontend to backend and everything in between.
            </p>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section class={styles.expertise}>
        <h2 class={styles.sectionTitle}>What I can help with</h2>
        <div class={styles.expertiseGrid}>
          <div class={styles.expertiseCard}>
            <h3>Technical Advisory</h3>
            <p>
              Making sense of technology choices can be overwhelming. I offer practical guidance
              on architecture, framework selection, and engineering best practices — without the jargon.
            </p>
          </div>
          <div class={styles.expertiseCard}>
            <h3>Full-Stack Development</h3>
            <p>
              From frontend frameworks to backend systems, I work across the stack.
              Specialized in JavaScript/TypeScript ecosystems, modern web technologies,
              and building things that actually work.
            </p>
          </div>
          <div class={styles.expertiseCard}>
            <h3>Code Review & Mentoring</h3>
            <p>
              Sometimes you just need a second pair of eyes or someone to talk through a problem.
              I provide code reviews, pair programming sessions, and mentoring for developers
              at any stage of their journey.
            </p>
          </div>
        </div>
      </section>

      {/* Recent Writing */}
      <section class={styles.recentWriting}>
        <h2 class={styles.sectionTitle}>Recent thoughts</h2>
        <p class={styles.writingIntro}>
          I write about the things I learn, the challenges I face, and the patterns I find useful.
          Here are some recent articles:
        </p>
        <div class={styles.articlesList}>
          {recentArticles.map((article) => (
            <article class={styles.articlePreview}>
              <a href={article.url} class={styles.articleLink}>
                <h3 class={styles.articleTitle}>{article.title}</h3>
                <p class={styles.articleSummary}>{article.summary}</p>
                <time class={styles.articleDate}>
                  {new Date(article.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
              </a>
            </article>
          ))}
        </div>
        <a href="/blog" class={styles.viewAllLink}>
          View all articles →
        </a>
      </section>

      {/* CTA Section */}
      <section class={styles.cta}>
        <h2 class={styles.ctaTitle}>Let's work together</h2>
        <p class={styles.ctaText}>
          Whether you need help with a specific technical challenge or are looking for ongoing advisory,
          I'd love to hear about what you're working on. No pressure, just a conversation.
        </p>
        <div class={styles.contactLinks}>
          <a
            href="https://www.linkedin.com/in/valeria-viana-gusmao-80b210b6/"
            target="_blank"
            rel="noopener noreferrer"
            class={styles.contactButton}
          >
            Connect on LinkedIn
          </a>
          <a
            href="https://github.com/ValeriaVG"
            target="_blank"
            rel="noopener noreferrer"
            class={styles.contactButtonSecondary}
          >
            View GitHub
          </a>
        </div>
      </section>
    </main>
  );
}

const styles = {
  main: css`
    padding: 3rem 1.5rem 4rem;

    @media (max-width: 640px) {
      padding: 2rem 1rem 3rem;
    }
  `,
  hero: css`
    margin: 2rem auto 6rem;
    max-width: 48rem;

    @media (max-width: 640px) {
      margin: 1rem auto 4rem;
    }
  `,
  heroContent: css`
    display: flex;
    align-items: center;
    gap: 3rem;

    @media (max-width: 768px) {
      flex-direction: column;
      gap: 2rem;
      text-align: center;
    }
  `,
  heroImageWrapper: css`
    flex-shrink: 0;

    @media (max-width: 768px) {
      order: -1;
    }
  `,
  heroImage: css`
    width: 240px;
    height: 240px;
    border-radius: 50%;
    object-fit: cover;
    border: 5px solid #f5f5f5;
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);

    @media (max-width: 768px) {
      width: 180px;
      height: 180px;
    }

    @media (max-width: 480px) {
      width: 160px;
      height: 160px;
    }
  `,
  heroText: css`
    flex: 1;
  `,
  heroGreeting: css`
    font-size: 1rem;
    font-weight: 500;
    margin: 0 0 0.75rem;
    opacity: 0.6;
    letter-spacing: 0.02em;

    @media (max-width: 768px) {
      font-size: 0.9375rem;
    }
  `,
  heroTitle: css`
    font-size: 2.25rem;
    font-weight: 600;
    margin: 0 0 1.25rem;
    line-height: 1.2;
    letter-spacing: -0.015em;

    @media (max-width: 768px) {
      font-size: 2rem;
    }

    @media (max-width: 640px) {
      font-size: 1.75rem;
    }
  `,
  heroSubtitle: css`
    font-size: 1.125rem;
    line-height: 1.7;
    margin: 0;
    opacity: 0.7;

    @media (max-width: 768px) {
      font-size: 1.0625rem;
    }

    @media (max-width: 640px) {
      font-size: 1rem;
    }
  `,
  expertise: css`
    margin: 6rem auto;
    max-width: 52rem;

    @media (max-width: 640px) {
      margin: 4rem auto;
    }
  `,
  sectionTitle: css`
    font-size: 2rem;
    font-weight: 600;
    margin: 0 0 3rem;
    text-align: center;
    letter-spacing: -0.01em;

    @media (max-width: 640px) {
      font-size: 1.625rem;
      margin: 0 0 2.5rem;
    }
  `,
  expertiseGrid: css`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 3rem 2.5rem;

    @media (max-width: 640px) {
      gap: 2.5rem;
    }
  `,
  expertiseCard: css`
    padding: 0;

    h3 {
      font-size: 1.375rem;
      font-weight: 600;
      margin: 0 0 1rem;
      letter-spacing: -0.01em;
    }

    p {
      line-height: 1.7;
      margin: 0;
      opacity: 0.75;
      font-size: 1rem;
    }
  `,
  recentWriting: css`
    margin: 6rem auto;
    max-width: 42rem;

    @media (max-width: 640px) {
      margin: 4rem auto;
    }
  `,
  writingIntro: css`
    text-align: center;
    line-height: 1.7;
    opacity: 0.75;
    margin: 0 0 3rem;
    font-size: 1.0625rem;

    @media (max-width: 640px) {
      margin: 0 0 2.5rem;
    }
  `,
  articlesList: css`
    display: flex;
    flex-direction: column;
    gap: 2.5rem;
  `,
  articlePreview: css`
    border-top: 1px solid #e5e5e5;
    padding-top: 2rem;

    &:first-child {
      border-top: none;
      padding-top: 0;
    }
  `,
  articleLink: css`
    text-decoration: none;
    display: block;
    opacity: 1;
    transition: opacity 0.2s ease;

    &:hover {
      opacity: 0.7;

      h3 {
        opacity: 0.85;
      }
    }
  `,
  articleTitle: css`
    font-size: 1.375rem;
    font-weight: 600;
    margin: 0 0 0.75rem;
    color: inherit;
    letter-spacing: -0.01em;
    line-height: 1.3;
  `,
  articleSummary: css`
    line-height: 1.7;
    margin: 0 0 0.75rem;
    opacity: 0.75;
    font-size: 1rem;
  `,
  articleDate: css`
    font-size: 0.9375rem;
    opacity: 0.5;
  `,
  viewAllLink: css`
    display: inline-block;
    margin-top: 2.5rem;
    font-weight: 500;
    text-decoration: none;
    opacity: 0.7;
    transition: opacity 0.2s ease;
    font-size: 1rem;

    &:hover {
      opacity: 1;
    }
  `,
  cta: css`
    margin: 7rem auto 0;
    max-width: 36rem;
    text-align: center;
    padding: 3rem 0;

    @media (max-width: 640px) {
      margin: 5rem auto 0;
      padding: 2rem 0;
    }
  `,
  ctaTitle: css`
    font-size: 2rem;
    font-weight: 600;
    margin: 0 0 1.25rem;
    letter-spacing: -0.01em;

    @media (max-width: 640px) {
      font-size: 1.625rem;
    }
  `,
  ctaText: css`
    line-height: 1.7;
    margin: 0 0 2.5rem;
    opacity: 0.75;
    font-size: 1.0625rem;
  `,
  contactLinks: css`
    display: flex;
    gap: 1rem;
    justify-content: center;
    flex-wrap: wrap;
  `,
  contactButton: css`
    display: inline-block;
    padding: 0.875rem 1.75rem;
    background: #1a1a1a;
    color: #fff;
    text-decoration: none;
    border-radius: 0.375rem;
    font-weight: 500;
    transition: all 0.2s ease;
    opacity: 1;
    font-size: 1rem;

    &:hover {
      opacity: 0.9;
      transform: translateY(-1px);
    }
  `,
  contactButtonSecondary: css`
    display: inline-block;
    padding: 0.875rem 1.75rem;
    background: transparent;
    color: inherit;
    text-decoration: none;
    border: 1.5px solid #e5e5e5;
    border-radius: 0.375rem;
    font-weight: 500;
    transition: all 0.2s ease;
    opacity: 0.75;
    font-size: 1rem;

    &:hover {
      opacity: 1;
      border-color: #1a1a1a;
      transform: translateY(-1px);
    }
  `,
};
