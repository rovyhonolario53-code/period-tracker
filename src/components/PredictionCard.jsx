import { getAverageCycleLength, predictNextPeriod } from "../lib/cycles";
import { diffInDays, formatDate, todayString } from "../lib/dates";

export default function PredictionCard({ periods }) {
  const next = predictNextPeriod(periods);
  const average = getAverageCycleLength(periods);

  if (next === null) return <p>Log in your first period to see predictions</p>;

    const daysUntil = diffInDays(todayString(), next );

    let message ;
    if (daysUntil > 0) message = `in ${daysUntil} days`
    else if (daysUntil === 0) message = "today";
    else message = `you are ${Math.abs(daysUntil)} late`

    return (
        <div className="rounded mt-4 border p-4">
            <h2>Next Period:</h2>
            <p>{formatDate(next)} {message}</p>
            <p>Average Cycle: {average ? `${average} days` : "Not enough data yet"}</p>
        </div>
    )

}


