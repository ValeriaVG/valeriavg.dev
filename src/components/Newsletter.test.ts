import { describe, it, expect } from "vitest";
import { html } from "hono/html";
import { HtmlEscapedCallbackPhase, resolveCallback } from "hono/utils/html";
import { createElement } from "hono/jsx";
import { Newsletter, NEWSLETTER } from "./Newsletter";

async function render(element: ReturnType<typeof createElement>) {
  return resolveCallback(
    html`${element}`,
    HtmlEscapedCallbackPhase.Stringify,
    false,
    {}
  );
}

describe("Newsletter", () => {
  it("subscribes via the Buttondown embed endpoint", async () => {
    const output = await render(createElement(Newsletter, { title: "Subscribe" }));

    expect(output).toContain(NEWSLETTER.subscribeUrl);
    expect(output).toMatch(/method=["']?post/);
    expect(output).toMatch(/name=["']?email/);
    expect(output).toMatch(/type=["']?email/);
    expect(output).toMatch(/required/);
  });

  it("attributes signup to the Buttondown refer page", async () => {
    const output = await render(createElement(Newsletter, { title: "Subscribe" }));

    expect(output).toContain(NEWSLETTER.referUrl);
  });

  it("renders copy as children so callers control line breaks", async () => {
    const output = await render(
      createElement(
        Newsletter,
        { title: "Subscribe" },
        "Main line",
        createElement("br", {}),
        "No more than once a week."
      )
    );

    expect(output).toContain("Main line");
    expect(output).toContain("<br");
    expect(output).toContain("No more than once a week.");
  });
});
