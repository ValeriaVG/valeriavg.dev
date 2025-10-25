import type { PropsWithChildren } from "hono/jsx";
import { css, Style } from "hono/css";
import { html } from "hono/html";

export function Layout({ children }: PropsWithChildren) {
  return (
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <link rel="icon" href="/favicon.png" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {html`<script
            async
            src="https://www.googletagmanager.com/gtag/js?id=G-0K48DBJ4GD"
          ></script>
          <script>
            window.dataLayer = window.dataLayer || [];
            function gtag() {
              dataLayer.push(arguments);
            }
            gtag("js", new Date());
            gtag("config", "G-0K48DBJ4GD");
          </script>`}

        <Style />
      </head>
      <body class={styles.global}>
        <header class={styles.header}>
          <a href="/" class={styles.logo}>
            <img src="/logo.svg" alt="Female behind a laptop with a heart" />
            <span>ValeriaVG</span>
          </a>
          <navbar class={styles.navbar}>
            <ul>
              <li>
                <a
                  href="https://github.com/ValeriaVG"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/valeria-viana-gusmao-80b210b6/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </navbar>
        </header>
        {children}
        <footer class={styles.footer}>
          ©Valeria Viana Gusmao {new Date().getFullYear()}
        </footer>
      </body>
    </html>
  );
}

const styles = {
  global: css`
:-hono-global {
html,
body {
  margin: 0;
  padding: 0;
  width: 100vw;
  min-height: 100vh;
  font-family: sans-serif;
  line-height: 1.2;
}
body {
  display: flex;
  flex-direction: column;
  flex-wrap: wrap;
}
img {
  max-width: 100%;
}

main {
  margin: 0 auto;
  padding: 0.5rem 1rem;
  max-width: 40rem;
  width: 100%;
  box-sizing: border-box;
  min-height: 80vh;
}

main > p > img {
  margin: 0 auto;
  display: block;
}

a {
  color: inherit;
  opacity: 0.75;
}
a:hover {
  opacity: 1;
}
blockquote {
  border-left: 0.25rem solid gainsboro;
  padding-left: 1rem;
  margin-left: 0;
}
.highlight pre {
  padding: 1rem;
  border-radius: 0.25rem;
  overflow-x: auto;
  background: #2d2d2d;
  color: white;
}
}
`,
  header: css`
    display: flex;
    margin: 0 auto;
    padding: 0.5rem 1rem;
    max-width: 40rem;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    box-sizing: "border-box",
  `,
  footer: css`
    display: flex;
    margin: 1rem auto 0;
    padding: 0.5rem 1rem;
    max-width: 40rem;
    align-items: center;
    justify-content: center;
    width: 100%;
    font-size: 0.8rem;
    opacity: 0.75;
    box-sizing: border-box;
  `,
  logo: css`
  img {
      height: 2rem;
      margin-right: 0.5rem;
    }
    display: flex;
    align-items: center;
    font-weight: bolder;
    line-height: 2rem;
    text-decoration: none;
    opacity: 1;
    
  `,
  navbar: css`
    ul {
      list-style-type: none;
      padding: 0;
      margin: 0;
      display: flex;

      li + li {
        margin-left: 0.5rem;
      }
    }
  `,
};
