import { useState } from "react";
import { formatDate } from "../lib/dates";

const MOODS = ["happy", "calm", "tired", "sad", "irritable"];

export default function DayPanel({ day, log, onStart, onEnd, onSaveLog }) {
  const [mood, setMood] = useState(log?.mood ?? "");

  return (
    <div className="rounded mt-4 border p-4">
      <h2>{formatDate(day)}</h2>
      <button onClick={() => onStart(day)}>Period Started</button>
      <button onClick={() => onEnd(day)}>Period Ended</button>

      <h3>Mood</h3>
      <div>
        {MOODS.map((m) => (
          <button
            key={m}
            onClick={() => setMood(m)}
            className={mood === m ? "font-bold underline" : ""}
          >
            {m}
          </button>
        ))}
      </div>

      <button onClick={() => onSaveLog(day, { mood, symptoms: log?.symptoms ?? [] })}>
        Save log
      </button>
    </div>
  );
}