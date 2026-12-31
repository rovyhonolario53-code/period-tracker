import { useState } from "react";
import { formatDate } from "../lib/dates";

const MOODS = ["happy", "calm", "tired", "sad", "irritable"];
const SYMPTOMS = ["cramps", "headache", "backache", "acne", "bloating", "bacne", "tender breasts", "fatigue", "nausea"]

export default function DayPanel({ day, log, onStart, onEnd, onSaveLog }) {
  const [mood, setMood] = useState(log?.mood ?? "");
  const [symptoms, setSymptoms] = useState(log?.symptoms ?? "");

  function toggleSymptoms(name) {
    setSymptoms((current) => {
      current.includes(name) ? current.filter((s) => s !== name) :
      [...current, name]
    })
  }

  return (
    <div className="card mt-4">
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
      
      <h3>Symptoms</h3>
      <div>
        {SYMPTOMS.map((s) => (
          <button
            key={s}
            onClick={() => setSymptoms(s)}
            className={symptoms === s ? "font-bold underline" : ""}
          >
            {s}
          </button>
        ))}
      </div>

      <button onClick={() => onSaveLog(day, { mood, symptoms: log?.symptoms ?? [] })}>
        Save log
      </button>
    </div>
  );
}