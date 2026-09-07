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
        description={BOOK.description}
        canonical={CANONICAL}
        image={COVER_IMAGE}
      />

      {/* Hero */}
      <BookHero
        cover={BOOK.cover}
        coverAlt={`${BOOK.title} book cover`}
        title={BOOK.title}
        subtitle={BOOK.subtitle}
        subtitlePunch={BOOK.subtitlePunch}
        ctaHref={BOOK.stripeUrl}
        ctaLabel="Preorder the book"
        price={BOOK.preorderPrice}
        oldPrice={BOOK.price}
        priceBadge="25% off until October 31st"
        benefits={[`Will be available on or before ${BOOK.shipBy}`, "Full refund otherwise"]}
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
            The "AI-first mindset", which we all were forced to embrace, turned out to be "human in
            the loop" of endless review of AI-generated slop. We never asked for it.
          </p>
          <p>
            And yet stopping feels impossible, especially when a colleague excitedly shares his
            new agent-powered pet project. Which makes you jump to a conclusion that you're not
            good enough somehow.
          </p>
        </div>
      </section>

      {/* The turn */}
      <section class={styles.turn}>
        <div class={styles.prose}>
          <p>There is nothing wrong with you, and AI is not the enemy either.</p>
          <p>
            It can be a great tool, but it needs to be grounded in reality and used to automate
            the parts of your workflow that you choose to automate.
          </p>
          <p>
            As a seasoned developer, I've lived through more than one transformation. And as a
            manager I've coached more than a few developers out of this identity crisis. So believe
            me when I say: you can get your confidence and joy back too.
          </p>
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
              ],
            },
            {
              title: "Who it's not for",
              items: [
                "This book won't help you remove software development, or the developers doing it, from the product lifecycle.",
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
            But most importantly, I want people to find their footing in AI just like I did mine,
            stop being afraid of it, and use it deliberately and only when it makes sense.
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
              question: "When will it be ready?",
              answer: `The book will be available on or before ${BOOK.shipBy}.`,
            },
            {
              question: "What's the refund policy?",
              answer: (
                <>
                  If the book is not ready by {BOOK.shipBy}, you get a full refund automatically. Returns are accepted within 60 days of delivery for a full
                  refund. And you can cancel your preorder for a full refund any time before
                  release date.{" "}
                  <a href={BOOK.refundPolicyUrl}>Refund policy</a>
                </>
              ),
            },
            {
              question: "Is this book anti-AI?",
              answer:
                "The book is neither pro nor anti AI. I'm a strong believer that high-quality software can only be created by people who have the autonomy to choose how they do it.",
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
            `Will be available on or before ${BOOK.shipBy}`,
            "Full refund otherwise",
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
