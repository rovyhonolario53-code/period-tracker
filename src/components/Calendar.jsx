import { useState } from "react";
import { getMonthGrid, parseDate } from "../lib/dates";

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];

export default function Calendar() {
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



  return (
    <div>

        <div className="flex items-center justify-between">
            <button onClick={ () => changeMonth(-1)}>‹</button>

            <h2>{title}</h2>

            <button onClick={ () => changeMonth(1)}>›</button>
        </div>

      <div className="grid grid-cols-7 text-center">
        {WEEKDAYS.map((d, i) => (
          <div key={i}>{d}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 text-center">
        {grid.map((cell) => (
          <div key={cell.date} className={cell.inMonth ? "" : "text-gray-400"}>
            {parseDate(cell.date).getDate()}
          </div>
        ))}
      </div>
    </div>
  );
}
