import { css } from "hono/css";

/**
 * Primary action button: solid dark on light backgrounds.
 */
export const button = css`
  display: inline-block;
  background: #1a1a1a;
  color: #ffffff;
  font-weight: 600;
  font-size: 1.0625rem;
  text-decoration: none;
  padding: 0.875rem 1.75rem;
  border-radius: 0.375rem;
  opacity: 1;

  &:hover {
    background: #333333;
    opacity: 1;
  }

  @media (max-width: 640px) {
    width: 100%;
    box-sizing: border-box;
    text-align: center;
  }
`;

/**
 * Small-print paragraph placed under a component.
 */
export const note = css`
  color: #444;
  margin: 0;
`;

/**
 * Small-print paragraph placed under a call-to-action button.
 */
export const ctaNote = css`
  font-size: 0.875rem;
  color: #666;
  margin: 0.75rem 0 0;
`;
