import { describe, it, expect } from "vitest";
import { html } from "hono/html";
import { HtmlEscapedCallbackPhase, resolveCallback } from "hono/utils/html";
import { createElement } from "hono/jsx";
import { Talks } from "./Talks";
import { talks, formatTalkDate } from "lib/talks";
import { PERSON_ID } from "core/meta";

async function render(element: ReturnType<typeof createElement>) {
  return resolveCallback(
    html`${element}`,
    HtmlEscapedCallbackPhase.Stringify,
    false,
    {}
  );
}

describe("Talks", () => {
  it("renders every talk with title, venue and formatted date", async () => {
    const output = await render(createElement(Talks, {}));

    for (const talk of talks) {
      expect(output).toContain(talk.title);
      // Text content is HTML-escaped, so raw "&" appears as "&amp;"
      expect(output).toContain(talk.venue.replace(/&/g, "&amp;"));
      expect(output).toContain(formatTalkDate(talk.date));
    }
  });

  it("renders talks newest first", async () => {
    const output = await render(createElement(Talks, {}));

    const positions = talks.map((talk) => output.indexOf(talk.title));
    expect(positions).toEqual([...positions].sort((a, b) => a - b));
  });

  it("links to episodes and slides, all opening in a new tab", async () => {
    const output = await render(createElement(Talks, {}));

    expect(output).toContain(
      "https://shows.acast.com/evolution-exchange-nordics-podcast/episodes/evo-nordics-705-future-of-productivity-with-ai"
    );
    expect(output).toContain("/talks/how-do-I-delegate.pdf");

    const expectedLinks = talks.reduce((n, t) => n + (t.links?.length ?? 0), 0);
    expect((output.match(/target=["']?_blank/g) ?? []).length).toBe(expectedLinks);
    expect(output).toMatch(/rel=["']?noopener/);
  });

  it("renders a card image per talk that has one", async () => {
    const output = await render(createElement(Talks, {}));

    for (const talk of talks.filter((t) => t.image)) {
      expect(output).toContain(talk.image!);
      expect(output).toContain(`alt="${talk.title}"`);
    }
  });

  it("emits schema.org JSON-LD linking every talk to the site Person", async () => {
    const output = await render(createElement(Talks, {}));

    expect(output).toContain("application/ld+json");
    expect(output).toContain('"@type":"PodcastEpisode"');
    expect(output).toContain('"@type":"PodcastSeries"');
    expect(output).toContain('"@type":"Event"');
    expect(output).toContain(`"@id":"${PERSON_ID}"`);

    // Episode names composed from the show badge, matching the feed's naming
    expect(output).toContain("Evo Nordics #705 - Future Of Productivity With AI");
    // Only episodes with a canonical page get a url
    expect(output).toContain(
      '"url":"https://shows.acast.com/evolution-exchange-nordics-podcast/episodes/evo-nordics-705-future-of-productivity-with-ai"'
    );

    // The JSON-LD parses and every node has a type
    const match = output.match(/<script type="application\/ld\+json">(.+?)<\/script>/s);
    const graph = JSON.parse(match![1]);
    expect(graph["@graph"]).toHaveLength(talks.length);
    for (const node of graph["@graph"]) {
      expect(node["@type"]).toBeTruthy();
      expect(node["@id"]).toBeTruthy();
    }
  });

  it("marks up dates with machine-readable datetime attributes", async () => {
    const output = await render(createElement(Talks, {}));

    for (const talk of talks) {
      expect(output).toContain(`datetime="${talk.date}"`);
    }
  });
});

describe("formatTalkDate", () => {
  it("formats full dates as month, day, year", () => {
    expect(formatTalkDate("2026-04-10")).toBe("April 10, 2026");
    expect(formatTalkDate("2025-03-21")).toBe("March 21, 2025");
  });

  it("formats month-only dates without a day", () => {
    expect(formatTalkDate("2025-11")).toBe("November 2025");
  });
});
