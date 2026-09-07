import { SITE_URL } from "core/meta";

/**
 * Single source of truth for the Grounded AI preorder page:
 * book identity, pricing and the preorder link.
 */
export const BOOK = {
  title: "Grounded AI For Software Developers",
  subtitle:
    "Build your workflows deliberately around your strengths and preferences.",
  subtitlePunch: "And get your flow back.",
  description:
    "An unbiased atlas of AI tools, frameworks and providers, a concrete and actionable plan, and everything you need to know to build your workflows deliberately and get your confidence and joy back.",
  path: "/grounded-ai",
  cover: "/grounded-ai/book-cover.png",
  price: "$49",
  preorderPrice: "$36.75",
  shipBy: "January 20, 2027",
  refundPolicyUrl: "/policy/refund",
  /**
   * The 25% preorder discount is prefilled via the promo code in the link
   * itself, so no discount code is displayed on the page.
   */
  stripeUrl:
    "https://buy.stripe.com/00wcN5eD92ZR8zyfNB4ow01?prefilled_promo_code=PREORDER25",
} as const;

export const CANONICAL = `${SITE_URL}${BOOK.path}`;
export const COVER_IMAGE = `${SITE_URL}${BOOK.cover}`;
