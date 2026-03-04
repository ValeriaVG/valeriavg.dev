import { css } from "hono/css";

const SITE_URL = "https://valeriavg.dev";

function getPageUrl(baseUrl: string, page: number): string {
  return `${SITE_URL}${baseUrl}/${page}`;
}

/** Renders rel="prev" and rel="next" link tags for pagination SEO */
export function PaginationLinks({
  current = 1,
  total,
  baseUrl,
}: {
  current?: number;
  total: number;
  baseUrl: string;
}) {
  if (total < 2) return null;

  const prevPage = current > 1 ? current - 1 : null;
  const nextPage = current < total ? current + 1 : null;

  return (
    <>
      {prevPage && <link rel="prev" href={getPageUrl(baseUrl, prevPage)} />}
      {nextPage && <link rel="next" href={getPageUrl(baseUrl, nextPage)} />}
    </>
  );
}

export default function Pagination({
  current = 1,
  total,
  baseUrl,
}: {
  current?: number;
  total: number;
  baseUrl: string;
}) {
  if (total < 2) return null;
  return (
    <nav>
      <ul class={styles.list}>
        {Array(total)
          .fill(0)
          .map((_, i) => {
            const page = i + 1;
            if (current === page)
              return (
                <li>
                  <span>{current}</span>
                </li>
              );
            return (
              <li>
                <a href={`${baseUrl}/${page}`}>{page}</a>
              </li>
            );
          })}
      </ul>
    </nav>
  );
}

const styles = {
  list: css`
    margin: 2rem 0 0;
    padding: 0;
    display: inline-flex;
    gap: 0.25rem;
    list-style-type: none;
    a, span {
      display: inline-flex;
      padding: 0.25rem;
    }
  `,
};
