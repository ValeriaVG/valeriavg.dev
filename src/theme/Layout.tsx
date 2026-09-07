import type { PropsWithChildren } from "hono/jsx";
import { css, Style } from "hono/css";
import { raw } from "hono/html";
import { PERSON_ID, WEBSITE_ID } from "core/meta";

const siteSchemas = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: "https://valeriavg.dev",
      name: "ValeriaVG",
      description:
        "Engineering leader, builder, occasional writer sharing insights on web development and software engineering.",
      publisher: { "@id": PERSON_ID },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: "https://valeriavg.dev/tags/{search_term}",
        },
        "query-input": "required name=search_term",
      },
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: "Valeria Viana Gusmao",
      url: "https://valeriavg.dev",
      image: "https://valeriavg.dev/valeria.png",
      sameAs: [
        "https://github.com/ValeriaVG",
        "https://www.linkedin.com/in/valeria-viana-gusmao-80b210b6/",
      ],
      jobTitle: "Engineering Leader",
    },
  ],
};

/**
 * PostHog client-side analytics snippet (posthog-js loader stub + init).
 * Served to EU via the j.valeriavg.dev reverse proxy; the proxy must also
 * serve the SDK asset at /static/array.js.
 */
const posthogSnippet = `
    !function(t,e){var o,n,p,r;e.__SV||(window.posthog && window.posthog.__loaded)||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}p||((p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",p.onerror=function(){p=null},(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r));var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],Object.defineProperty(u,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)")}}),Object.defineProperty(u.people,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(){return u.toString(1)+".people (stub)"}}),o="El Rl Pl Al Ll init iu ru Xl tu au fa eu uu Jl cu fu pu capture getExtension nu Ml yu calculateEventProperties mu register register_once register_for_session unregister unregister_for_session ku Yl bu getFeatureFlag getFeatureFlagPayload getFeatureFlagResult getAllFeatureFlags isFeatureEnabled reloadFeatureFlags updateFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSurveysLoaded onSessionId getSurveys getActiveMatchingSurveys renderSurvey displaySurvey cancelPendingSurvey canRenderSurvey canRenderSurveyAsync Su identify setPersonProperties unsetPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags resetGroupPropertiesForFlags resetGroupPropertiesForFlags reset xu shutdown setIdentity clearIdentity get_distinct_id get_groups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException addExceptionStep captureLog startExceptionAutocapture stopExceptionAutocapture loadToolbar get_property getSessionProperty vu createPersonProfile setInternalOrTestUser wu Dl $l opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing get_explicit_consent_status is_capturing clear_opt_in_out_capturing hu debug pa ns getPageViewId captureTraceFeedback captureTraceMetric Vl".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
    posthog.init('phc_os2eFPgs3JSGNHkJMtS7eRuNLTJBmYbJJVLqnhT6fS4R', {
        api_host: 'https://j.valeriavg.dev', // your managed reverse proxy domain
        ui_host: 'https://eu.posthog.com', // necessary because you're using a proxy, this way links will point back to PostHog properly
        defaults: '2026-05-30',
        person_profiles: 'identified_only', // or 'always' to create profiles for anonymous users as well
    })
`;

export function Layout({
  children,
  hideHeader,
  hideBanner,
}: PropsWithChildren<{ hideHeader?: boolean; hideBanner?: boolean }>) {
  return (
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <link rel="icon" href="/favicon.png" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />

        {/* Site-wide structured data for GEO/AEO */}
        <script type="application/ld+json">
          {raw(JSON.stringify(siteSchemas))}
        </script>
        {/* PostHog analytics: pageviews, autocapture, session replay */}
        <script>{raw(posthogSnippet)}</script>
        <Style />
      </head>
      <body class={styles.global}>
        {!hideBanner && (
          <a href="/grounded-ai" class={styles.bookBanner}>
            I am writing a book! <span class={styles.bannerMore}>Click here</span>
          </a>
        )}
        {!hideHeader && (
          <header class={styles.header}>
            <a href="/" class={styles.logo}>
              <img src="/logo.svg" alt="Female behind a laptop with a heart" />
              <span>ValeriaVG</span>
            </a>
            <navbar class={styles.navbar}>
              <ul>

                <li>
                  <a href="/blog">Blog</a>
                </li>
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
        )}
        {children}
        <footer class={styles.footer}>
          <div class={styles.footerContent}>
            <div class={styles.footerLeft}>
              <img src="/logo.svg" alt="Female behind a laptop with a heart" class={styles.footerLogo} />
              <div class={styles.footerCopyright}>
                © {new Date().getFullYear()} Valeria Viana Gusmao
              </div>
            </div>
            <div class={styles.footerLinks}>

              <a href="/feed.xml" title="RSS Feed">
                RSS
              </a>
              <a
                href="https://github.com/ValeriaVG"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/valeria-viana-gusmao-80b210b6/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>

            </div>
          </div>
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
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif;
  line-height: 1.6;
  color: #1a1a1a;
}
body {
  display: flex;
  flex-direction: column;
  flex-wrap: wrap;
  background: #ffffff;
}
img {
  max-width: 100%;
}

main {
  margin: 0 auto;
  padding: 2rem 1.5rem;
  max-width: 48rem;
  width: 100%;
  box-sizing: border-box;
  min-height: calc(100vh - 200px);
  flex: 1;

  @media (max-width: 640px) {
    padding: 1.5rem 1rem;
  }
}

main > p > img {
  margin: 0 auto;
  display: block;
}

a {
  color: inherit;
  opacity: 0.75;
  transition: opacity 0.2s ease;
}
a:hover {
  opacity: 1;
}
blockquote {
  border-left: 0.25rem solid #e5e5e5;
  padding-left: 1.5rem;
  margin-left: 0;
  color: #666;
}
.highlight pre {
  padding: 1.5rem;
  border-radius: 0.5rem;
  overflow-x: auto;
  background: #2d2d2d;
  color: white;
  line-height: 1.6;
}
}
`,
  bookBanner: css`
    position: sticky;
    top: 0;
    z-index: 10;
    display: block;
    width: 100%;
    box-sizing: border-box;
    background: #1a1a1a;
    color: #ffffff;
    text-align: center;
    padding: 0.75rem 1rem;
    font-size: 0.875rem;
    font-weight: 500;
    letter-spacing: 0.01em;
    text-decoration: none;
    opacity: 1;
    transition: background 0.2s ease;

    &:hover {
      background: #000000;
    }

    @media (max-width: 640px) {
      padding: 0.625rem 1rem;
      font-size: 0.8125rem;
    }
  `,
  bannerMore: css`
    text-decoration: underline;
    text-underline-offset: 0.2em;
  `,
  header: css`
    display: flex;
    margin: 0 auto;
    padding: 1.5rem 1.5rem 1rem;
    max-width: 48rem;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    box-sizing: border-box;
    border-bottom: 1px solid #f0f0f0;

    @media (max-width: 640px) {
      padding: 1.25rem 1rem 0.75rem;
      flex-direction: column;
      gap: 1rem;
      align-items: flex-start;
    }
  `,
  footer: css`
    margin: 4rem auto 0;
    padding: 2rem 1.5rem;
    max-width: 48rem;
    width: 100%;
    box-sizing: border-box;
    border-top: 1px solid #f0f0f0;

    @media (max-width: 640px) {
      padding: 1.5rem 1rem;
    }
  `,
  footerContent: css`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1.5rem;

    @media (max-width: 640px) {
      flex-direction: column;
      text-align: center;
    }
  `,
  footerLeft: css`
    display: flex;
    align-items: center;
    gap: 0.75rem;
  `,
  footerLogo: css`
    width: 2rem;
    height: 2rem;
    border-radius: 50%;
    padding: 0.25rem;
    background: #f5f5f5;
  `,
  footerCopyright: css`
    font-size: 0.875rem;
    opacity: 0.6;
  `,
  footerLinks: css`
    display: flex;
    flex-wrap: wrap;
    gap: 1.5rem;

    a {
      font-size: 0.875rem;
      font-weight: 500;
      text-decoration: none;
      opacity: 0.6;
      transition: opacity 0.2s ease;
      white-space: nowrap;

      &:hover {
        opacity: 1;
      }
    }

    @media (max-width: 640px) {
      gap: 1rem;
    }
  `,
  logo: css`
    img {
      height: 2.5rem;
      margin-right: 0.75rem;
    }
    display: flex;
    align-items: center;
    font-weight: 600;
    font-size: 1.125rem;
    line-height: 2.5rem;
    text-decoration: none;
    opacity: 1;
    transition: opacity 0.2s ease;

    &:hover {
      opacity: 0.75;
    }

    @media (max-width: 640px) {
      img {
        height: 2rem;
        margin-right: 0.5rem;
      }
      font-size: 1rem;
      line-height: 2rem;
    }
  `,
  navbar: css`
    ul {
      list-style-type: none;
      padding: 0;
      margin: 0;
      display: flex;
      gap: 1.5rem;

      @media (max-width: 640px) {
        gap: 1rem;
      }
    }

    a {
      font-weight: 500;
      font-size: 0.9375rem;
      opacity: 0.7;
      transition: opacity 0.2s ease;

      &:hover {
        opacity: 1;
      }
    }
  `,
};
