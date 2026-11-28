import { useState } from "preact/hooks";
import Calendar from "./Calendar";
import styles from "./calendar.module.css";

/** The live demo at the top of "Implementing custom Calendar component". */
export default function CalendarExample() {
	const [state, setState] = useState<string[]>();
	const onSelect = (...dates: string[]) => setState(dates);

	return (
		<div className={styles.example}>
			<Calendar onSelect={onSelect} />
			<div className={styles.result}>
				{!!state?.length && (
					<>
						<br />
						<strong>Selected dates:</strong> <br />
						{state.join(" - ")}
					</>
				)}
			</div>
		</div>
	);
}
