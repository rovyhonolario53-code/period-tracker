import { getAverageCycleLength } from "../lib/cycles";
import { diffInDays, formatDate } from "../lib/dates";


export default function HistoryList( {periods, onDelete}) {
    if (periods.length === 0) return null;

    const sorted = [...periods].sort((a,b) => a.start.localeCompare(b.start))
    const average = getAverageCycleLength(periods)


    return (
    <div className="card">
        <h2>History</h2>
        <p>Average cycle: {average ? `${average} days` : "Not enough data yet"}</p>
        <ul>
            {sorted.map((p, i) => {
                const next = sorted[i + 1];
                const length = p.end ? diffInDays(p.start, p.end) + 1 : null
                const cycle = next ? diffInDays(p.start, next.start) : null

                return (
                    <li key = {p.start}>
                        {formatDate(p.start)} - {p.end ? formatDate(p.end) : "ongoing"}
                        {length && ` · ${length} days`}
                        {cycle && ` · cycle: ${cycle} days`}
                        <button onClick={ () => onDelete(p.start)}>Delete</button>
                    </li>
                )
            })
            .reverse()
            }
        </ul>




    </div>)


}