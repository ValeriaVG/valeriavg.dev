export interface TalkLink {
  label: string;
  href: string;
}

export interface Talk {
  /** Slug used for the card image: /talks/:id.png */
  id: string;
  title: string;
  /** Talk format, e.g. "Talk" or "Podcast panel" */
  type: string;
  /** Event or show, e.g. "Evolution Exchange Nordics Podcast, Evo Nordics #705" */
  venue: string;
  /** "YYYY-MM-DD" for a full date, "YYYY-MM" when only the month is known */
  date: string;
  /** Canonical external page for the episode/talk, when one exists (used for schema.org markup) */
  externalUrl?: string;
  /** Slider card image; a typographic panel is rendered when missing */
  image?: string;
  links?: TalkLink[];
}

/**
 * Talks and podcast appearances, newest first.
 */
export const talks: Talk[] = [
  {
    id: "future-of-productivity-with-ai",
    title: "Future Of Productivity With AI",
    type: "Podcast panel",
    venue: "Evolution Exchange Nordics Podcast, Evo Nordics #705",
    date: "2026-04-10",
    image: "/talks/future-of-productivity-with-ai.jpeg",
    externalUrl:
      "https://shows.acast.com/evolution-exchange-nordics-podcast/episodes/evo-nordics-705-future-of-productivity-with-ai",
    links: [
      {
        label: "Listen",
        href: "https://shows.acast.com/evolution-exchange-nordics-podcast/episodes/evo-nordics-705-future-of-productivity-with-ai",
      },
    ],
  },
  {
    id: "hiq-march-2026",
    title:
      "Make Site Go Brrr! Or how to prioritise and articulate the need for tech improvements to non-technical stakeholders",
    type: "Talk",
    venue: "HiQ meetup",
    date: "2026-03-25",
    image: "/talks/hiq-prioritisation.jpg",
    links: [{ label: "Slides", href: "/talks/hiq-march-2026.pdf" }],
  },
  {
    id: "how-do-I-delegate",
    title: "How do I delegate when I can do it better myself?",
    type: "Talk",
    venue: "LeadDev × H&M meetup, Stockholm",
    date: "2026-01-29",
    image: "/talks/leaddev-delegation.jpg",
    links: [
      { label: "Slides", href: "/talks/how-do-I-delegate.pdf" },
    ],
  },
  {
    id: "scaling-teams",
    title: "Scaling Teams – Lessons From Startups To Enterprises",
    type: "Podcast panel",
    venue: "Evolution Exchange Nordics Podcast, Evo Nordics #664",
    date: "2025-11",
    image: "/talks/scaling-teams.jpeg",
    links: [
      {
        label: "Episodes",
        href: "https://shows.acast.com/evolution-exchange-nordics-podcast/episodes",
      },
      {
        label: "Apple Podcasts",
        href: "https://podcasts.apple.com/podcast/id1572442468",
      },
    ],
  },
  {
    id: "women-in-tech-leadership",
    title: "Women In Tech Leadership",
    type: "Podcast panel",
    venue: "Evolution Exchange Nordics Podcast, Evo Nordics #562",
    date: "2025-03-21",
    image: "/talks/women-in-tech-leadership.jpeg",
    externalUrl:
      "https://podcasts.apple.com/eg/podcast/evo-nordics-562-women-in-tech-leadership/id1572442468?i=1000700274414",
    links: [
      {
        label: "Listen",
        href: "https://podcasts.apple.com/eg/podcast/evo-nordics-562-women-in-tech-leadership/id1572442468?i=1000700274414",
      },
    ],
  },
];

/**
 * Formats "2026-04-10" as "April 10, 2026" and "2025-11" as "November 2025".
 * Dates are built at local midnight so the calendar day never shifts
 * regardless of the timezone the page is rendered in.
 */
export function formatTalkDate(date: string): string {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(year, month - 1, day ?? 1).toLocaleDateString("en-US", {
    ...(day ? { day: "numeric" } : {}),
    month: "long",
    year: "numeric",
  });
}
