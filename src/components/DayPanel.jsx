import { useState } from "react";
import { formatDate, todayString } from "../lib/dates";

const MOODS = ["happy", "calm", "tired", "sad", "irritable"];
const SYMPTOMS = [
  "cramps",
  "headache",
  "backache",
  "acne",
  "bloating",
  "bacne",
  "tender breasts",
  "fatigue",
  "nausea",
];
const FLOW = ["light", "medium", "heavy"];
const PAIN = ["none", "mild", "moderate", "severe"];

export default function DayPanel({
  day,
  log,
  onStart,
  onEnd,
  onSaveLog,
  openStart,
  period,
  onDelete,
}) {
  const [mood, setMood] = useState(log?.mood ?? "");
  const [symptoms, setSymptoms] = useState(log?.symptoms ?? []);
  const [saved, setSaved] = useState(false);
  const [flow, setFlow] = useState(log?.flow ?? "");
  const [pain, setPain] = useState(log?.pain ?? "");
  const [notes, setNotes] = useState(log?.notes ?? "")

  function toggleSymptoms(name) {
    setSymptoms((current) =>
      current.includes(name)
        ? current.filter((s) => s !== name)
        : [...current, name],
    );
  }

  function handleSave() {
    onSaveLog(day, { mood, symptoms, flow, pain, notes });
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  }

  const canEnd = openStart && day >= openStart;
  const isFuture = day > todayString();

  function handleDelete() {
    if (window.confirm("Delete this period?")) {
      onDelete(period.start);
    }
  }

  return (
    <div className="card">
      <h2 className="my-2 mx-auto text-center text-primary font-heading text-lg">
        {formatDate(day)}
      </h2>
      {isFuture ? (
        <p>You can log this day once it arrives.</p>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-2">
            <button
              className="rounded-full border border-primary py-3 text-sm font-medium text-primary"
              onClick={() => onStart(day)}
            >
              Period Started
            </button>
            <button
              className="rounded-full border border-primary py-3 text-sm font-medium text-primary disabled:opacity-40"
              disabled={!canEnd}
              onClick={() => onEnd(day)}
            >
              Period Ended
            </button>
          </div>

          <h3>Mood</h3>
          <div>
            <div className="flex flex-wrap gap-2">
              {MOODS.map((m) => (
                <button
                  key={m}
                  onClick={() => setMood(m)}
                  className={`rounded-full border px-4 py-2 text-sm capitalize ${
                    m === mood
                      ? "bg-primary border-primary text-white"
                      : "bg-white border-secondary text-ink"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <h3>Symptoms</h3>
          <div>
            <div className="flex flex-wrap gap-2">
              {SYMPTOMS.map((s) => (
                <button
                  key={s}
                  onClick={() => toggleSymptoms(s)}
                  className={`rounded-full border px-4 py-2 text-sm capitalize ${
                    symptoms.includes(s)
                      ? "bg-primary border-primary text-white"
                      : "bg-white border-secondary text-ink"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {period && (<>
          <h3>Flow Level</h3>
          <div>
            <div className="flex flex-wrap gap-2">
              {FLOW.map((f) => (
                <button
                  key={f}
                  onClick={() => setFlow(f)}
                  className={`rounded-full border px-4 py-2 text-sm capitalize ${
                    f === flow
                      ? "bg-primary border-primary text-white"
                      : "bg-white border-secondary text-ink"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div></>)}

          {period && (<>
          <h3>Pain Level</h3>
          <div>
            <div className="flex flex-wrap gap-2">
              {PAIN.map((p) => (
                <button
                  key={p}
                  onClick={() => setPain(p)}
                  className={`rounded-full border px-4 py-2 text-sm capitalize ${
                  p === pain
                      ? "bg-primary border-primary text-white"
                      : "bg-white border-secondary text-ink"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div></>)}

          <h3>Additional Notes</h3>
          <div>
            <div>
              <textarea 
              value={notes}
              name="notes" 
              id="note"
              onChange={(e) => setNotes(e.target.value)}
              className="rezize-none w-full border border-secondary p-3 text-base"
              placeholder=""
              ></textarea>
            </div>
          </div>



          <button
            className="w-full bg-primary rounded-full py-3 my-3 text-white font-medium"
            onClick={handleSave}
          >
            {saved ? "Saved ✓" : "Save Log"}
          </button>
          {period && (
            <button
              className="w-full py-2 text-sm font-medium text-red-700"
              onClick={handleDelete}
            >
              Delete this period
            </button>
          )}
        </>
      )}
    </div>
  );
}
