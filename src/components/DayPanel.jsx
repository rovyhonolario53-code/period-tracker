import { formatDate } from "../lib/dates";

export default function DayPanel( {day, onStart, onEnd } ) {
    if (!day) return null;

    return (
        <div className="rounded mt-4 border p-4">
            <h2>{formatDate(day)}</h2>
            <button onClick={ () => onStart(day)}>Period Started</button>
            <button onClick={ () => onEnd(day)}>Period Ended</button>
        </div>
    )
}