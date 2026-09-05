import { Meta } from "core/meta";
import { css } from "hono/css";
import { raw } from "hono/html";
import { Newsletter } from "components";
import type { Article } from "types";

export default function LandingPage({
  recentArticles,
}: {
  recentArticles: Omit<Article, "content">[];
}) {
  return (
    <main class={styles.main}>
      <Meta
        title="Valeria Viana Gusmao"
        description="Engineering leader, builder, writer and speaker with over 18 years of experience in the tech industry."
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
            <img
              src="/logo.svg"
              alt="Female behind a laptop with a heart"
              class={styles.heroLogo}
            />
          </div>

          <div class={styles.heroText}>
            <p class={styles.heroGreeting}>Hi, I'm Valeria</p>
            <p class={styles.heroSubtitle}>
              Engineering leader, builder, writer and speaker with over 18 years of experience in the tech industry.
            </p>
          </div>

        </div>
      </section>

      {/* Philosophy Section */}
      <section class={styles.philosophy}>
        <h2 class={styles.philosophyTitle}>
          Engineer → Leader → Human
        </h2>
        <div class={styles.philosophyContent}>
          <p>
            There's a lot of noise out there. New frameworks every week. AI that's going to replace us all (it won't).
            The pressure to ship more and faster, learn faster, be everywhere at once.
          </p>
          <p>
            Stepping up from individual contributor to leadership makes it even more challenging: suddenly you're expected to shield others from it without stifling their growth.
            And sound confident while figuring out as you go too.
          </p>
          <p>
            This website is a collection of tutorials, essays and articles about things I've learned along the way.
            I update it when I have something worth sharing with no particular schedule.
          </p>
        </div>
      </section>

      {/* Recent Writing */}
      <section class={styles.recentWriting}>
        <div class={styles.sectionHeader}>
          <h2 class={styles.sectionTitle}>Recent Thoughts</h2>

        </div>

        {/* Featured Article */}
        {recentArticles[0] && (
          <article class={styles.featuredArticle}>
            <a href={recentArticles[0].url} class={styles.articleTitleLink}>
              <h3 class={styles.featuredArticleTitle}>{recentArticles[0].title}</h3>
            </a>
            {recentArticles[0].tags && recentArticles[0].tags.length > 0 && (
              <div class={styles.articleTags}>
                {recentArticles[0].tags.map((tag) => (
                  <a href={`/tags/${encodeURIComponent(tag)}`} class={styles.tag}>#{tag}</a>
                ))}
              </div>
            )}
            <p class={styles.featuredArticleSummary}>{recentArticles[0].summary}</p>
            <div class={styles.articleMeta}>
              <time class={styles.articleDate}>
                {new Date(recentArticles[0].date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
            </div>
          </article>
        )}

        {/* Recent Articles Grid */}
        {recentArticles.length > 1 && (
          <div class={styles.articlesGrid}>
            {recentArticles.slice(1, 3).map((article) => (
              <article class={styles.articlePreview}>
                <a href={article.url} class={styles.articleTitleLink}>
                  <h3 class={styles.articleTitle}>{article.title}</h3>
                </a>
                {article.tags && article.tags.length > 0 && (
                  <div class={styles.articleTags}>
                    {article.tags.map((tag) => (
                      <a href={`/tags/${encodeURIComponent(tag)}`} class={styles.tag}>#{tag}</a>
                    ))}
                  </div>
                )}
                <p class={styles.articleSummary}>{article.summary}</p>
                <div class={styles.articleMeta}>
                  <time class={styles.articleDate}>
                    {new Date(article.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>

                </div>
              </article>
            ))}
          </div>
        )}
        <a href="/blog" class={styles.viewAllLink}>
          Read all articles →
        </a>
      </section>

      {/* Newsletter */}
      <Newsletter title="Subscribe">
        Get a digest of new and trending articles, tips & tricks straight to your inbox.
        <br />
        No more than once a week.
      </Newsletter>
    </main>
  );
}

const styles = {
  main: css`
    padding: 2rem 1.5rem 3rem;

    @media (max-width: 640px) {
      padding: 1.5rem 1rem 2rem;
    }
  `,
  hero: css`
    margin: 1rem auto 2rem;
    max-width: 48rem;

    @media (max-width: 640px) {
      margin: 0.5rem auto 1.5rem;
    }
  `,
  heroContent: css`
    display: flex;
    align-items: center;
    gap: 2rem;

    @media (max-width: 768px) {
      flex-direction: column;
      gap: 1.5rem;
      text-align: left;
    }
  `,
  heroImageWrapper: css`
    flex-shrink: 0;
    position: relative;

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
  heroLogo: css`
    position: absolute;
    bottom: 10px;
    right: 10px;
    width: 60px;
    height: 60px;
    border-radius: 50%;
    background: #fff;
    padding: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    border: 3px solid #fff;

    @media (max-width: 768px) {
      width: 50px;
      height: 50px;
      padding: 6px;
      bottom: 8px;
      right: 8px;
    }

    @media (max-width: 480px) {
      width: 45px;
      height: 45px;
      padding: 5px;
      bottom: 5px;
      right: 5px;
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
  heroQuote: css`
    position: relative;
    margin: 1.5rem 0 0;
    padding: 2rem 0 1rem 2.5rem;

    @media (max-width: 768px) {
      padding: 1.5rem 0 1rem 2rem;
      margin: 1.25rem 0 0;
    }


    &::before {
      content: '"';
      position: absolute;
      left: 0.15em;
      top: 0.5rem;
      font-size: 4em;
      line-height: 1;
      color: #000;
      opacity: 0.08;
      font-family: Georgia, serif;
      font-weight: 700;

      @media (max-width: 768px) {
        font-size: 3.5em;
        top: 0.3rem;
      }

      @media (max-width: 640px) {
        font-size: 3em;
      }
    }

    p {
      font-size: 1.25rem;
      line-height: 1.8;
      margin: 0 0 1rem;
      color: #1a1a1a;
      font-weight: 400;
      position: relative;
      z-index: 1;

      @media (max-width: 768px) {
        font-size: 1.125rem;
      }

      @media (max-width: 640px) {
        font-size: 1.0625rem;
      }
    }

    cite {
      display: block;
      font-size: 1.2rem;
      font-style: normal;
      opacity: 0.9;
      font-weight: 500;
      margin-top: 0.5rem;

      @media (max-width: 640px) {
        font-size: 1rem;
      }
    }
  `,
  philosophy: css`
    margin: 4rem auto;
    max-width: 48rem;

    @media (max-width: 640px) {
      margin: 3rem auto;
    }
  `,
  philosophyTitle: css`
    font-size: 2.25rem;
    font-weight: 600;
    margin: 0 0 2rem;
    text-align: left;
    line-height: 1.2;
    letter-spacing: -0.015em;

    @media (max-width: 768px) {
      font-size: 2rem;
      margin: 0 0 1.75rem;
    }

    @media (max-width: 640px) {
      font-size: 1.75rem;
      margin: 0 0 1.5rem;
    }
  `,
  philosophyContent: css`
    display: flex;
    flex-direction: column;
    gap: 0;

    p {
      font-size: 1.125rem;
      line-height: 1.8;
      margin: 0;
      padding: 0 0 2.5rem;
      position: relative;

      &:not(:last-child)::after {
        content: '◆';
        position: absolute;
        left: 50%;
        bottom: 0;
        transform: translateX(-50%) translateY(-50%);
        font-size: 0.75rem;
        opacity: 0.3;
        color: #1a1a1a;
      }

      &:first-child {
        padding-top: 0;
      }

      @media (max-width: 768px) {
        font-size: 1.0625rem;
      }

      @media (max-width: 640px) {
        font-size: 1rem;
      }
    }
  `,
  expertise: css`
    margin: 6rem auto;
    max-width: 52rem;

    @media (max-width: 640px) {
      margin: 4rem auto;
    }
  `,
  sectionHeader: css`
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin-bottom: 1rem;

    @media (max-width: 640px) {
      flex-direction: column;
      align-items: flex-start;
      gap: 0.5rem;
    }
  `,
  sectionTitle: css`
    font-size: 0.875rem;
    font-weight: 600;
    margin: 0;
    text-align: left;
    letter-spacing: 0.1em;
    opacity: 0.75;
    text-transform: uppercase;
    @media (max-width: 640px) {
      font-size: 0.8125rem;
    }
  `,
  quote: css`
    max-width: 42rem;
    margin: 0 auto 3rem;
    padding: 0 1.5rem;
    text-align: left;

    p {
      font-size: 1.125rem;
      line-height: 1.8;
      margin: 0 0 1rem;
      opacity: 0.8;
      font-style: italic;
    }

    cite {
      font-size: 1rem;
      font-style: normal;
      opacity: 0.75;
      font-weight: 500;
    }

    @media (max-width: 640px) {
      padding: 0;
      margin: 0 auto 2.5rem;

      p {
        font-size: 1.0625rem;
      }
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
  projects: css`
    margin: 1rem auto 2rem;
    max-width: 42rem;
    text-align: center;
    padding: 0;

    @media (max-width: 640px) {
      margin: 0.5rem auto 1.5rem;
    }
  `,
  projectsTitle: css`
    font-size: 1.5rem;
    font-weight: 600;
    margin: 0 0 1.25rem;
    letter-spacing: -0.01em;

    @media (max-width: 640px) {
      font-size: 1.375rem;
    }
  `,
  projectsText: css`
    line-height: 1.8;
    margin: 0 0 1rem;
    opacity: 0.8;
    font-size: 1.0625rem;

    @media (max-width: 640px) {
      font-size: 1rem;
    }
  `,
  projectsList: css`
    display: flex;
    flex-direction: column;
    gap: 0;
    margin-top: 0.5rem;
    text-align: left;
  `,
  projectCard: css`
    display: block;
    padding: 1.5rem 0;
    text-decoration: none;
    color: inherit;

    &:hover h3 {
      text-decoration: underline;
    }
  `,
  projectName: css`
    font-size: 1.25rem;
    font-weight: 600;
    margin: 0 0 0.75rem;
    color: #000;
    letter-spacing: -0.01em;
    line-height: 1.3;

    @media (max-width: 640px) {
      font-size: 1.125rem;
    }
  `,
  projectDescription: css`
    line-height: 1.7;
    margin: 0;
    opacity: 0.75;
    font-size: 1rem;
  `,
  recentWriting: css`
    margin: 4rem auto;
    max-width: 52rem;

    @media (max-width: 640px) {
      margin: 3rem auto;
    }
  `,
  writingIntro: css`
    text-align: left;
    line-height: 1.7;
    opacity: 0.75;
    margin: 0 0 2.5rem;
    font-size: 1.0625rem;

    @media (max-width: 640px) {
      margin: 0 0 2rem;
    }
  `,
  featuredArticle: css`
    padding: 0 0 2.5rem 0;
    margin-bottom: 2rem;

    @media (max-width: 640px) {
      padding: 1.75rem 0;
      margin-bottom: 1.5rem;
    }
  `,
  featuredArticleTitle: css`
    font-size: 1.75rem;
    font-weight: 600;
    margin: 0 0 1rem;
    color: #000;
    letter-spacing: -0.015em;
    line-height: 1.3;

    @media (max-width: 640px) {
      font-size: 1.5rem;
    }
  `,
  featuredArticleSummary: css`
    line-height: 1.7;
    margin: 0 0 1rem;
    opacity: 0.75;
    font-size: 1.125rem;

    @media (max-width: 640px) {
      font-size: 1rem;
    }
  `,
  articlesGrid: css`
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 2rem;
    margin-bottom: 2rem;

    @media (max-width: 768px) {
      grid-template-columns: 1fr;
      gap: 1.5rem;
    }
  `,
  articlePreview: css`
    padding: 1.5rem 0;

    @media (max-width: 640px) {
      padding: 1.25rem 0;
    }
  `,
  articleTitleLink: css`
    text-decoration: none;
    display: inline-block;

    &:hover h3 {
      text-decoration: underline;
    }
  `,
  articleTitle: css`
    font-size: 1.25rem;
    font-weight: 600;
    margin: 0 0 0.75rem;
    color: #000;
    letter-spacing: -0.01em;
    line-height: 1.3;

    @media (max-width: 640px) {
      font-size: 1.125rem;
    }
  `,
  articleSummary: css`
    line-height: 1.7;
    margin: 0 0 0.75rem;
    opacity: 0.75;
    font-size: 1rem;
  `,
  articleTags: css`
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin: 0.75rem 0;
  `,
  tag: css`
    display: inline-block;
    color: #1a1a1a;
    font-size: 0.8125rem;
    font-weight: 500;
    border-radius: 0.25rem;
    opacity: 0.75;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
      opacity: 1;
    }
    letter-spacing: 0.01em;
  `,
  articleMeta: css`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 0.75rem;

    @media (max-width: 640px) {
      flex-direction: column;
      align-items: flex-start;
      gap: 0.5rem;
    }
  `,
  articleDate: css`
    font-size: 0.9375rem;
    opacity: 0.75;
  `,
  readMoreLink: css`
    font-size: 0.9375rem;
    font-weight: 500;
    text-decoration: none;
    opacity: 0.75;
    transition: opacity 0.2s ease;

    &:hover {
      opacity: 1;
    }
  `,
  viewAllLink: css`
    display: inline-block;
    margin-top: 1rem;
    font-weight: 500;
    text-decoration: none;
    opacity: 0.7;
    transition: opacity 0.2s ease;
    font-size: 1rem;

    &:hover {
      opacity: 1;
    }
  `,
  recommendations: css`
    width: 100vw;
    position: relative;
    left: 50%;
    transform: translateX(-50%);
    margin: 2.5rem 0 4rem;

    @media (max-width: 640px) {
      margin: 2rem 0 3rem;
    }
  `,
  recommendationsHeader: css`
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin-bottom: 1rem;
    max-width: 48rem;
    margin-left: auto;
    margin-right: auto;
    padding: 0 1.5rem;

    @media (max-width: 640px) {
      flex-direction: column;
      align-items: flex-start;
      gap: 0.5rem;
      padding: 0 1rem;
    }
  `,
  recommendationsGrid: css`
    display: flex;
    gap: 1.5rem;
    margin-top: 1.5rem;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scroll-behavior: smooth;
    -webkit-overflow-scrolling: touch;
    padding: 0 1.5rem 0.5rem;
    list-style: none;
    margin: 1.5rem 0 0;

    scrollbar-width: none;
    &::-webkit-scrollbar {
      display: none;
    }

  `,
  recommendationCard: css`
    margin: 0;
    padding: 2rem;
    background: #f9f9f9;
    border-radius: 0.5rem;
    position: relative;
    flex: 0 0 min(22rem, 85vw);
    scroll-snap-align: start;
    display: flex;
    flex-direction: column;

    blockquote {
      margin: 0;
      padding: 0;
      border: none;
      color: inherit;
      display: flex;
      flex-direction: column;
      flex: 1;
    }

    &::before {
      content: '"';
      display: block;
      font-size: 3.5rem;
      line-height: 1;
      font-family: Georgia, serif;
      font-weight: 700;
      opacity: 0.15;
      margin-bottom: 0.25rem;
    }

    p {
      font-size: 1.125rem;
      line-height: 1.7;
      margin: 0;
      font-weight: 500;
      color: #1a1a1a;
      flex: 1;

      @media (max-width: 640px) {
        font-size: 1.0625rem;
      }
    }

    cite {
      display: block;
      font-size: 0.875rem;
      font-style: normal;
      font-weight: 400;
      opacity: 0.55;
      margin-top: 1.25rem;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

  `,
  dots: css`
    display: flex;
    justify-content: center;
    gap: 0.5rem;
    padding-top: 1.25rem;
  `,
  dot: css`
    width: 0.5rem;
    height: 0.5rem;
    border-radius: 50%;
    background: #1a1a1a;
    opacity: 0.2;
    display: inline-block;
    transition: opacity 0.2s ease;
    border: none;
    padding: 0;
    cursor: pointer;
  `,
  cta: css`
    margin: 2.5rem auto 0;
    max-width: 56rem;
    text-align: center;
    padding: 2rem 0;
    border-top: 1px solid #e5e5e5;
    border-bottom: 1px solid #e5e5e5;

    @media (max-width: 640px) {
      margin: 3rem auto 0;
      padding: 1.5rem 0;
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

    @media (max-width: 640px) {
      flex-direction: column;
    }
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
};
