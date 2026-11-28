import { css } from "hono/css";

const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export function Info({ tags, date }: { tags: string[]; date: Date }) {
  return (
    <section class={styles.info}>
      <span>
        {tags.map((tag, i) => (
          <>
            {i > 0 && ", "}
            <a href={`/tags/${tag}`}>
              #{tag}
            </a>
          </>
        ))}
      </span>
      <span class={styles.date}>
        <time dateTime={date.toISOString()}>
          {months[date.getMonth()]} {date.getDate()}, {date.getFullYear()}
        </time>
      </span>
    </section>
  );
}

const styles = {
  info: css`
    display: flex;
    flex-direction: column-reverse;
    margin-bottom: 2rem;
    @media screen and (min-width: 800px) {
      display: flex;
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1rem;
    }
  `,
  date: css`
    font-size: 0.8rem;
    opacity: 0.75;
    padding: 0.25rem 0;
  `,
};
