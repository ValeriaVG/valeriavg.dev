import { css } from "hono/css";
import { raw } from "hono/html";
import { PERSON_ID, SITE_URL } from "core/meta";
import { talks, formatTalkDate } from "lib/talks";
import type { Talk } from "lib/talks";

/**
 * Speaking section: a horizontal slider of talk and podcast cards,
 * newest first. Edit items in `src/lib/talks.ts`; card images live in
 * `static/talks/:id.*` (see scripts/generate-talk-images.ts).
 *
 * Emits schema.org JSON-LD next to the section (PodcastEpisode for podcast
 * panels, Event for talks), each linking back to the site's Person entity
 * (#person) so search/answer engines associate Valeria with the episodes
 * and events.
 */

/** venue "Show Name, Episode Badge" → [show, badge] */
function splitVenue(venue: string): [string, string | undefined] {
  const i = venue.indexOf(", ");
  return i === -1 ? [venue, undefined] : [venue.slice(0, i), venue.slice(i + 2)];
}

function schemaNode(talk: Talk) {
  const [show, badge] = splitVenue(talk.venue);
  if (talk.type === "Podcast panel") {
    return {
      "@type": "PodcastEpisode",
      "@id": `${SITE_URL}/#episode-${talk.id}`,
      name: badge ? `${badge} - ${talk.title}` : talk.title,
      datePublished: talk.date,
      ...(talk.externalUrl ? { url: talk.externalUrl } : {}),
      partOfSeries: { "@type": "PodcastSeries", name: show },
      contributor: { "@id": PERSON_ID },
    };
  }
  return {
    "@type": "Event",
    "@id": `${SITE_URL}/#talk-${talk.id}`,
    name: talk.title,
    startDate: talk.date,
    location: talk.venue,
    performer: { "@id": PERSON_ID },
  };
}

const schema = {
  "@context": "https://schema.org",
  "@graph": talks.map(schemaNode),
};
export function Talks() {
  return (
    <section class={styles.section}>
      <div class={styles.sectionHeader}>
        <h2 class={styles.sectionTitle}>Speaking</h2>
      </div>

      <p class={styles.intro}>
        Talks and podcast panels on engineering leadership, delegation, scaling
        teams and AI productivity.
      </p>

      <script type="application/ld+json">{raw(JSON.stringify(schema))}</script>

      <div class={styles.slider}>
        {talks.map((talk) => (
          <article class={styles.card}>
            {talk.image ? (
              <img
                class={styles.image}
                src={talk.image}
                alt={talk.title}
                loading="lazy"
                decoding="async"
              />
            ) : (
              <div class={styles.imageFallback} aria-hidden="true">
                {talk.type}
              </div>
            )}
            <div class={styles.content}>
              <h3 class={styles.title}>{talk.title}</h3>
              <p class={styles.venue}>
                {talk.type} · {talk.venue}
              </p>
              <div class={styles.meta}>
                <time class={styles.date} datetime={talk.date}>
                  {formatTalkDate(talk.date)}
                </time>
                {talk.links && talk.links.length > 0 && (
                  <div class={styles.links}>
                    {talk.links.map((link) => (
                      <a
                        class={styles.link}
                        href={link.href}
                        {...(link.href.startsWith("http")
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                      >
                        {link.label} →
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

const styles = {
  section: css`
    margin: 4rem auto;
    max-width: 52rem;

    @media (max-width: 640px) {
      margin: 3rem auto;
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
  intro: css`
    margin: 0 0 1.5rem;
    font-size: 1rem;
    line-height: 1.7;
    opacity: 0.75;
  `,
  slider: css`
    display: flex;
    gap: 1.5rem;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scroll-behavior: smooth;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;

    /* Break out of the content column to span the full viewport,
       but inset the cards by the page content padding so the first
       card aligns with the section header. 22.5rem = half of main's
       48rem minus its 1.5rem side padding. */
    box-sizing: border-box;
    width: 100vw;
    position: relative;
    left: 50%;
    transform: translateX(-50%);
    padding: 0.25rem max(1.5rem, calc(50vw - 22.5rem)) 0.5rem;
    scroll-padding-inline: max(1.5rem, calc(50vw - 22.5rem));

    &::-webkit-scrollbar {
      display: none;
    }

    @media (max-width: 640px) {
      padding-inline: 1rem;
      scroll-padding-inline: 1rem;
    }
  `,
  card: css`
    flex: 0 0 min(24rem, 85vw);
    scroll-snap-align: start;
    background: #f9f9f9;
    border-radius: 0.5rem;
    display: flex;
    flex-direction: column;
    margin: 0;

    @media (max-width: 640px) {
      flex-basis: 85vw;
    }
  `,
  image: css`
    display: block;
    width: 100%;
    aspect-ratio: 16 / 9;
    object-fit: cover;
    border-radius: 0.5rem 0.5rem 0 0;
  `,
  imageFallback: css`
    display: flex;
    align-items: center;
    justify-content: center;
    aspect-ratio: 16 / 9;
    border-radius: 0.5rem 0.5rem 0 0;
    background: #f0f0f0;
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    opacity: 0.5;
  `,
  content: css`
    display: flex;
    flex-direction: column;
    flex: 1;
    padding: 1.25rem;
  `,
  title: css`
    font-size: 1.0625rem;
    font-weight: 600;
    margin: 0 0 0.5rem;
    color: #000;
    letter-spacing: -0.01em;
    line-height: 1.4;

    @media (max-width: 640px) {
      font-size: 1rem;
    }
  `,
  venue: css`
    line-height: 1.6;
    margin: 0 0 0.75rem;
    opacity: 0.75;
    font-size: 0.875rem;
  `,
  meta: css`
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.75rem;
    margin-top: auto;
  `,
  date: css`
    font-size: 0.875rem;
    opacity: 0.75;
  `,
  links: css`
    display: flex;
    flex-wrap: wrap;
    gap: 0.875rem;
  `,
  link: css`
    font-size: 0.875rem;
    font-weight: 500;
    text-decoration: none;
    opacity: 0.75;
    transition: opacity 0.2s ease;
    white-space: nowrap;

    &:hover {
      opacity: 1;
    }
  `,
};
