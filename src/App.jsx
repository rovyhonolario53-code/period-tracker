import { useState } from "react";
import Calendar from "./components/Calendar";
import { useCycleData } from "./hooks/useCycleData";
import DayPanel from "./components/DayPanel";
import PredictionCard from "./components/PredictionCard";
import HistoryList from "./components/HistoryList";

export default function App() {
  const { data, startPeriod, endPeriod, saveLog, deletePeriod} = useCycleData();
  const [selected, setSelected] = useState(null);

  return (
    <>
      <Calendar periods={data.periods} selected={selected} onSelect={setSelected} />
      {selected && (
        <DayPanel key = {selected} day = {selected} onStart={startPeriod} onEnd={endPeriod} log = {data.logs[selected]} onSaveLog={saveLog}/>
      )}
      <PredictionCard periods = {data.periods}/>
      <HistoryList periods={data.periods} onDelete={deletePeriod} />
    </>
  );
}