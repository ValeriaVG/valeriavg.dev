/// <reference lib="dom" />
import { render, useState } from "hono/jsx/dom";
import Calendar from "./Calendar";
import { createCssContext } from "hono/css";

const ctx = createCssContext({ id: 'calendar-style' })
const css = ctx.css

export const ssr = () => {
  return <>
    <ctx.Style />
    <CalendarExample />
  </>
}


export default function CalendarExample() {
  const [state, setState] = useState<string[]>();
  const onSelect = (...dates: string[]) => setState(dates);

  return (

    <div id="calendar" className={styles.wrapper}>

      <Calendar onSelect={onSelect} />
      <div className={styles.result}>
        {!!state?.length && (
          <>
            <br />
            <strong>Selected dates:</strong> <br />
            {state?.join(" - ")}
          </>
        )}
      </div>
    </div>

  );
}

const styles = {
  wrapper: css`
    display: flex;
    gap: 1rem;
    flex-direction: column;
    align-items: center;
    @media screen and (min-width: 800px) {
      flex-direction: row;
      align-items: flex-start;
    }
  `,
  result: css`
    min-height: 4rem;
  `,
};

if (typeof document !== "undefined") {
  console.log('RENDERING!')
  render(<CalendarExample />, document.getElementById("calendar")!);
}
