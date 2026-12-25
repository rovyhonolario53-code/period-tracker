import { useState } from "react";
import Calendar from "./components/Calendar";
import { useCycleData } from "./hooks/useCycleData";
import DayPanel from "./components/DayPanel";

export default function App() {
  const { data, startPeriod, endPeriod, saveLog} = useCycleData();
  const [selected, setSelected] = useState(null);

  return (
    <>
      <Calendar periods={data.periods} selected={selected} onSelect={setSelected} />
      {selected ?? (
        <DayPanel day = {selected} onStart={startPeriod} onEnd={endPeriod} log = {data.logs[selected]} onSaveLog={saveLog}/>
      )}
    </>
  );
}