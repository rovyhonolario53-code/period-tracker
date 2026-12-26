import { useState } from "react";
import { getMonthGrid, parseDate, todayString } from "../lib/dates";
import { getPeriodStatus, getCyclePhase } from "../lib/cycles";

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];

  const STATUS_STYLES = {
            period: "bg-pink-500 text-white",
            predicted: "bg-pink-200",
          };

          const PHASE_STYLES = {
            fertile: "bg-green-200",
            ovulation: "bg-green-500 text-white",
          };

export default function Calendar({ periods, selected, onSelect }) {
  const now = new Date();
  const [view, setView] = useState({
    year: now.getFullYear(),
    month: now.getMonth(),
  });
  const grid = getMonthGrid(view.year, view.month);

  function changeMonth(delta) {
    const d = new Date(view.year, view.month + delta, 1);
    setView({ year: d.getFullYear(), month: d.getMonth() });
  }

  const title = new Date(view.year, view.month, 1).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const today = todayString();

  return (
    <div>
      <div className="flex items-center justify-between">
        <button onClick={() => changeMonth(-1)}>‹</button>
        <h2>{title}</h2>
        <button onClick={() => changeMonth(1)}>›</button>
      </div>

        

      <div className="grid grid-cols-7 text-center">
        {WEEKDAYS.map((d, i) => (
          <div key={i}>{d}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 text-center">
        {grid.map((cell) => {
          const status = getPeriodStatus(periods, cell.date);
          const phase = getCyclePhase(periods, cell.date)

        

          const style = STATUS_STYLES[status] ?? PHASE_STYLES[phase] ?? "";

          return (
            <button
              key={cell.date}
              onClick={ () => onSelect(cell.date)}
              className={`rounded p-2 ${cell.inMonth ? "" : "text-gray-400"} ${style} ${cell.date === selected ? "ring-2 ring-black": ""} ${cell.date === today ? "font-bold underline" : ""}`}
            >
              {parseDate(cell.date).getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}
