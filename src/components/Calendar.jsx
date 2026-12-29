import { useState } from "react";
import { getMonthGrid, parseDate, todayString } from "../lib/dates";
import { getPeriodStatus, getCyclePhase } from "../lib/cycles";

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];

const STATUS_STYLES = {
  period: "bg-period text-white",
  predicted: "bg-predicted border-1 border-dashed border-primary",
};

const LEGEND = [
  { label: "Period", style: "bg-period" },
  {
    label: "Predicted",
    style: "bg-predicted border-1 border-dashed border-primary",
  },
  { label: "Follicular", style: "bg-follicular" },
  { label: "Fertile", style: "bg-fertile" },
  { label: "Ovulation", style: "bg-ovulation" },
  { label: "Luteal", style: "bg-luteal" },
];

const PHASE_STYLES = {
  follicular: "bg-follicular",
  fertile: "bg-fertile",
  ovulation: "bg-ovulation",
  luteal: "bg-luteal",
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
    <div className="card">
      <div className="flex items-center justify-between mb-3">
        <button
          aria-label="Previous month"
          className="size-10 text-lg bg-secondary/30 rounded-full"
          onClick={() => changeMonth(-1)}
        >
          ‹
        </button>
        <h2 className="font-heading text-xl text-primary">{title}</h2>
        <button
          aria-label="Next month"
          className="size-10 text-lg bg-secondary/30 rounded-full"
          onClick={() => changeMonth(1)}
        >
          ›
        </button>
      </div>

      <div className="grid grid-cols-7 text-center">
        {WEEKDAYS.map((d, i) => (
          <div key={i}>{d}</div>
        ))}
      </div>

      <div className="grid gap-1 grid-cols-7 text-center">
        {grid.map((cell) => {
          const status = getPeriodStatus(periods, cell.date);
          const phase = getCyclePhase(periods, cell.date);

          const style = STATUS_STYLES[status] ?? PHASE_STYLES[phase] ?? "";

          return (
            <button
              key={cell.date}
              onClick={() => onSelect(cell.date)}
              className={`flex justify-center items-center aspect-square rounded-lg ${cell.inMonth ? "" : "text-ink/40"} ${style} ${cell.date === selected ? "ring-2 ring-ink" : ""} ${cell.date === today ? "relative after:absolute after:bottom-1 after:size-1 after:bg-current after:rounded-full" : ""}`}
            >
              {parseDate(cell.date).getDate()}
            </button>
          );
        })}
      </div>

      <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs">
        {LEGEND.map((item) => (
          <li key={item.label} className="flex items-center gap-1">
            <span className={`size-3 rounded-full ${item.style}`} />
            {item.label}
          </li>
        ))}
        <li className="flex items-center gap-1">
          <span className="size-1 rounded-full bg-ink" />
          Today
        </li>
      </ul>
      <p className="mt-3 text-xs text-ink/70">
  Predictions and phases are estimates. Don't use them for birth control.
</p>
    </div>
  );
}
