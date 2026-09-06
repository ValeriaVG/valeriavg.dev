import { css } from "hono/css";
import { Meta } from "core/meta";
import { Section, Comparison, About, Faq, PricingPanel } from "components";
import BookHero from "./BookHero";
import { BOOK, CANONICAL, COVER_IMAGE } from "./config";

const METR_STUDY_URL =
  "https://metr.org/blog/2026-02-24-uplift-update/#details-of-the-productivity-study";
const DEVTO_URL = "https://dev.to/valeriavg";

export default function BookPage() {
  return (
    <main>
      <Meta
        title={BOOK.title}
        description="An unbiased atlas of AI tools, frameworks and providers, a concrete and actionable plan, and everything you need to know to build your workflows deliberately. Get your flow back."
        canonical={CANONICAL}
        image={COVER_IMAGE}
      />

      {/* Hero */}
      <BookHero
        cover={BOOK.cover}
        coverAlt={`${BOOK.title} book cover`}
        title={BOOK.title}
        subtitle={BOOK.subtitle}
        ctaHref={BOOK.stripeUrl}
        ctaLabel="Preorder the book"
        price={BOOK.preorderPrice}
        oldPrice={BOOK.price}
        priceBadge="25% off"
        benefits={[`Ships on or before ${BOOK.shipBy}`, "Full refund if it slips"]}
      />

      {/* The problem */}
      <section class={styles.lead}>
        <div class={styles.prose}>
          <p>
            In a randomized controlled trial,{" "}
            <a href={METR_STUDY_URL} target="_blank" rel="noopener noreferrer">
              METR
            </a>{" "}
            found that experienced developers finished real tasks 19% slower when allowed to use
            AI tools. Yet they estimated the tools had made them 20% faster.
          </p>
          <p>
            The AI industry told us we'll become obsolete, called software a commodity and now is
            trying to "augment" us with piles of markdown skills and confusing tools.
          </p>
          <p>
            And it keeps telling us that the world is rapidly changing, chipping bit by bit at our
            professional identity.
          </p>
        </div>
      </section>

      {/* The turn */}
      <section class={styles.turn}>
        <div class={styles.prose}>
          <p>
            But it doesn't mean that AI is completely useless, though it needs to be grounded in
            the reality of software development to reap the benefits of automation.
          </p>
          <p>
            Seasoned developers who lived through more than one transformation managed to adapt
            to it easily and made AI yet another tool in their belt.
          </p>
          <p>And so can you.</p>
        </div>
      </section>

      {/* What's inside */}
      <Section title="What's inside">
        <ul class={styles.inside}>
          <li>What AI is and what it is not.</li>
          <li>An unbiased atlas of AI tools, frameworks and providers.</li>
          <li>A concrete and actionable plan to improve your daily work.</li>
          <li>
            Everything you need to know about writing high-quality agents yourself.
          </li>
        </ul>
      </Section>

      {/* Who it's for */}
      <Section>
        <Comparison
          columns={[
            {
              title: "Who it's for",
              items: [
                "This book is for developers who love the art of software development and want to keep enjoying their craft and gain confidence in their AI skills.",
                "It's also a great read for anyone curious about how AI actually works.",
              ],
            },
            {
              title: "Who it's not for",
              items: [
                "This book won't help you remove software development, or the developers doing it, from the product lifecycle.",
                "If you'd rather not think about the how and just get the result, this book is not for you.",
              ],
            },
          ]}
        />
      </Section>

      {/* About the author */}
      <Section title="About the author">
        <About image="/valeria.png" alt="Valeria Viana Gusmao">
          <p>
            I've been working in the tech industry for over 18 years. I've built small e-commerce
            websites and blogs and huge webstores for big brands and publishers. I've built
            mobile apps and distributed systems, and I'm currently leading a team of 16
            developers in one of the largest hospitality companies in the Nordics.
          </p>
          <p>
            I have written over a hundred passionate tech articles throughout the years, which
            were read by over 150,000 people on{" "}
            <a href={DEVTO_URL} target="_blank" rel="noopener noreferrer">
              Dev.to
            </a>{" "}
            alone (and liked by thousands of them).
          </p>
          <p>
            I've spoken at meetups, facilitated workshops and coached developers from interns to
            seniors.
          </p>
          <p>
            But most importantly, I have witnessed firsthand what AI hype does to one's sense of
            self and motivation. I gathered what I learned over the years and I hope that this
            book will allow me to spread this knowledge further than my 1-1s can.
          </p>
        </About>
      </Section>

      {/* FAQ */}
      <Section title="FAQ">
        <Faq
          items={[
            {
              question: "What format is the book?",
              answer: "The book is an ebook for now, available in PDF and epub.",
            },
            {
              question: "When will it ship?",
              answer: `The book ships on or before ${BOOK.shipBy}.`,
            },
            {
              question: "What's the refund policy?",
              answer: (
                <>
                  If the book doesn't ship by {BOOK.shipBy}, you get a full refund, no
                  questions asked. Returns are accepted within 60 days of delivery for a full
                  refund. And you can cancel your preorder for a full refund any time before
                  shipping.{" "}
                  <a href={BOOK.refundPolicyUrl}>Refund policy</a>
                </>
              ),
            },
            {
              question: "Is this book anti-AI?",
              answer: "The book is neither pro nor anti AI. It's the sane middle ground in between.",
            },
            {
              question: "Do I need a specific language or AI tool?",
              answer:
                "You don't need to use a specific AI tool or language, but it would be beneficial if you have access to a GenAI API and are familiar with basic programming concepts.",
            },
          ]}
        />
      </Section>

      {/* Preorder */}
      <Section>
        <PricingPanel
          label="Preorder"
          price={BOOK.preorderPrice}
          oldPrice={BOOK.price}
          priceSub="25% preorder discount"
          includes={[
            "PDF + epub ebook",
            `Ships on or before ${BOOK.shipBy}`,
            "Full refund if it slips",
            "Returns accepted within 60 days of delivery",
          ]}
          ctaHref={BOOK.stripeUrl}
          ctaLabel="Preorder the book"
          ctaNote="Secure checkout via Stripe"
        />
      </Section>

      {/* AI disclosure */}
      <section class={styles.disclosure}>
        <h3 class={styles.disclosureTitle}>AI disclosure</h3>
        <p>The book (as well as all my articles) is written by me, in my own words.</p>
        <p>
          The book cover was generated with AI from my draft and I use AI to review my text and
          point out the mistakes, which I then correct by hand.
        </p>
      </section>
    </main>
  );
}

const styles = {
  prose: css`
    p {
      font-size: 1.0625rem;
      color: #444;
      margin: 0 0 1rem;
    }

    p:last-child {
      margin-bottom: 0;
    }
  `,
  lead: css`
    margin-top: 3rem;
    position: relative;

    &::after {
      content: '◆';
      position: absolute;
      left: 50%;
      bottom: -2rem;
      transform: translateX(-50%) translateY(50%);
      font-size: 0.75rem;
      opacity: 0.3;
      color: #1a1a1a;
    }
  `,
  turn: css`
    margin-top: 4rem;
  `,
  inside: css`
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 0.875rem;

    li {
      font-size: 1.125rem;
      color: #333;
    }
  `,
  disclosure: css`
    margin-top: 4rem;
    border-top: 1px solid #f0f0f0;
    padding-top: 1.5rem;

    p {
      font-size: 0.9375rem;
      color: #666;
      margin: 0 0 0.75rem;
    }

    p:last-child {
      margin-bottom: 0;
    }
  `,
  disclosureTitle: css`
    font-size: 0.8125rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: #666;
    margin: 0 0 0.75rem;
  `,
};
