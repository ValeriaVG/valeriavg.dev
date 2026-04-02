import { Meta } from "core/meta";
import { css } from "hono/css";
import { raw } from "hono/html";

const projects = [
  {
    name: "Hounty",
    tagline: "AI-powered home management for real life",
    description:
      "Hounty uses AI to break down household tasks into manageable steps. Photograph a messy area, and the app generates specific, actionable tasks you can actually start. Built for families managing ADHD, executive dysfunction, or chronic fatigue - no shame-based motivation tactics, just practical help.",
    features: [
      "AI task generation from photos",
      "Before/after progress tracking",
      "Works fully offline with optional cloud sync",
      "Neurodivergent-friendly design",
    ],
    pricing: "Free with optional premium features",
    links: [
      { label: "Website", url: "https://hounty.app" },
      {
        label: "iOS App Store",
        url: "https://apps.apple.com/app/hounty/id6741363930",
      },
      { label: "Android Beta", url: "https://groups.google.com/g/hounty" },
    ],
  },
  {
    name: "Kvart",
    tagline: "A timer that respects your flow",
    description:
      "A minimalist countdown timer that helps you manage time without imposing rigid productivity systems. No forced Pomodoro breaks, no mandatory task lists, no productivity guilt trips - just a beautiful, reliable countdown timer.",
    features: [
      "Large visual countdown with progress ring",
      "Customizable durations and sound options",
      "Screen stays awake during timing",
      "ADHD-friendly visual feedback",
    ],
    pricing: "Free and open-source",
    links: [
      {
        label: "iOS App Store",
        url: "https://apps.apple.com/se/app/kvart/id6754662969",
      },
      { label: "Source Code", url: "https://github.com/valeriavg/kvart" },
    ],
  },
  {
    name: "CleanIt.Now",
    tagline: "Visual accountability for household tasks",
    description:
      "Create photo-based cleaning task lists and share them with others. Recipients have 24 hours to complete tasks and submit proof photos. Perfect for roommates, families, and anyone who needs to document and track household cleaning through visual evidence rather than verbal reminders.",
    features: [
      "Photo-based task creation",
      "Shareable links - no sign-up required",
      "24-hour completion window with photo proof",
      "Automatic data deletion for privacy",
    ],
    pricing: "Completely free",
    links: [{ label: "Website", url: "https://cleanit.now" }],
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://valeriavg.dev/projects",
      name: "Projects",
      description:
        "Apps and tools I've built to help people manage their homes and time better.",
      url: "https://valeriavg.dev/projects",
      author: { "@id": "https://valeriavg.dev/#person" },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: [
          {
            "@type": "MobileApplication",
            position: 1,
            name: "Hounty",
            description:
              "AI-powered home management app that breaks down household tasks into manageable steps.",
            applicationCategory: "LifestyleApplication",
            operatingSystem: "iOS, Android",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            url: "https://hounty.app",
          },
          {
            "@type": "MobileApplication",
            position: 2,
            name: "Kvart",
            description:
              "A minimalist countdown timer that respects your flow without imposing rigid productivity systems.",
            applicationCategory: "UtilitiesApplication",
            operatingSystem: "iOS",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            url: "https://apps.apple.com/se/app/kvart/id6754662969",
          },
          {
            "@type": "WebApplication",
            position: 3,
            name: "CleanIt.Now",
            description:
              "Visual accountability web app for household cleaning tasks with photo-based task creation.",
            applicationCategory: "LifestyleApplication",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            url: "https://cleanit.now",
          },
        ],
      },
    },
  ],
};

export default function ProjectsPage() {
  return (
    <main>
      <Meta
        title="Projects | Valeria Viana Gusmao"
        description="Apps and tools I've built to help people manage their homes and time better."
      />
      <script type="application/ld+json">
        {raw(JSON.stringify(jsonLd))}
      </script>

      <section class={styles.hero}>
        <h1 class={styles.title}>Projects</h1>
        <p class={styles.subtitle}>
          Apps and tools I've built in my spare time. All free to use.
        </p>
      </section>

      <section class={styles.projectsList}>
        {projects.map((project) => (
          <article class={styles.projectCard}>
            <header class={styles.projectHeader}>
              <h2 class={styles.projectName}>{project.name}</h2>
              <p class={styles.projectTagline}>{project.tagline}</p>
            </header>

            <p class={styles.projectDescription}>{project.description}</p>

            <div class={styles.features}>
              <h3 class={styles.featuresTitle}>Features</h3>
              <ul class={styles.featuresList}>
                {project.features.map((feature) => (
                  <li>{feature}</li>
                ))}
              </ul>
            </div>

            <div class={styles.pricing}>
              <span class={styles.pricingLabel}>Pricing:</span> {project.pricing}
            </div>

            <div class={styles.links}>
              {project.links.map((link) => (
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  class={styles.link}
                >
                  {link.label}
                </a>
              ))}
              {project.name === "Kvart" && (
                <a
                  href="https://www.producthunt.com/products/kvart?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-kvart"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    alt="Kvart on Product Hunt"
                    width="250"
                    height="54"
                    src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1113984&theme=light&t=1775118333673"
                  />
                </a>
              )}
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

const styles = {
  hero: css`
    margin-bottom: 3rem;

    @media (max-width: 640px) {
      margin-bottom: 2rem;
    }
  `,
  title: css`
    font-size: 2.25rem;
    font-weight: 600;
    margin: 0 0 0.75rem;
    letter-spacing: -0.015em;

    @media (max-width: 640px) {
      font-size: 1.75rem;
    }
  `,
  subtitle: css`
    font-size: 1.125rem;
    opacity: 0.7;
    margin: 0;
    line-height: 1.6;

    @media (max-width: 640px) {
      font-size: 1rem;
    }
  `,
  projectsList: css`
    display: flex;
    flex-direction: column;
    gap: 3rem;
  `,
  projectCard: css`
    padding-bottom: 3rem;
    border-bottom: 1px solid #e5e5e5;

    &:last-child {
      border-bottom: none;
      padding-bottom: 0;
    }
  `,
  projectHeader: css`
    margin-bottom: 1.25rem;
  `,
  projectName: css`
    font-size: 1.5rem;
    font-weight: 600;
    margin: 0 0 0.375rem;
    letter-spacing: -0.01em;

    @media (max-width: 640px) {
      font-size: 1.375rem;
    }
  `,
  projectTagline: css`
    font-size: 1rem;
    opacity: 0.6;
    margin: 0;
    font-style: italic;
  `,
  projectDescription: css`
    font-size: 1rem;
    line-height: 1.7;
    margin: 0 0 1.5rem;
    opacity: 0.85;
  `,
  features: css`
    margin-bottom: 1.25rem;
  `,
  featuresTitle: css`
    font-size: 0.875rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    opacity: 0.6;
    margin: 0 0 0.75rem;
  `,
  featuresList: css`
    margin: 0;
    padding-left: 1.25rem;
    line-height: 1.8;

    li {
      margin-bottom: 0.25rem;
    }
  `,
  pricing: css`
    font-size: 0.9375rem;
    margin-bottom: 1.25rem;
  `,
  pricingLabel: css`
    font-weight: 600;
  `,
  links: css`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.75rem;
  `,
  link: css`
    display: inline-block;
    padding: 0.5rem 1rem;
    background: #1a1a1a;
    color: #fff;
    text-decoration: none;
    border-radius: 0.375rem;
    font-size: 0.875rem;
    font-weight: 500;
    opacity: 1;
    transition: opacity 0.2s ease;

    &:hover {
      opacity: 0.85;
    }
  `,
};
