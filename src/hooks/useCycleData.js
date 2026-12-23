import { useEffect, useState } from "react";
import { loadData, saveData } from "../lib/storage";

export function useCycleData() {
  const [data, setData] = useState(loadData);

  useEffect(() => {
    saveData(data);
  }, [data]);

  function startPeriod(date) {
    setData((prev) => {
      if (prev.periods.some((p) => p.start === date)) return prev;
      return {
        ...prev,
        periods: [...prev.periods, { start: date, end: null }],
      };
    });
  }

  function endPeriod(date) {
    setData((prev) => ({
      ...prev,
      periods: prev.periods.map((p) => {
        return p.end === null ? { ...p, end: date } : p;
      }),
    }));
  }

  function saveLog(date, entry) {
  setData((prev) => ({
    ...prev,
    logs: { ...prev.logs, [date]: entry },
  }));
}

function deletePeriod(start) {
  setData((prev) => ({
    ...prev,
    periods: prev.periods.filter((p) => p.start !== start),
  }));
}
  return { data, startPeriod, endPeriod, saveLog, deletePeriod };
}


