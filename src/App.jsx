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
    <main className="space-y-4 max-w-sm p-4 m-auto">
      <header>
        <h2 className=" text-primary font-heading text-2xl">Dalaw</h2>
      </header>
      <PredictionCard periods = {data.periods}/>
      <Calendar periods={data.periods} selected={selected} onSelect={setSelected} />
      {selected && (
        <DayPanel key = {selected} day = {selected} onStart={startPeriod} onEnd={endPeriod} log = {data.logs[selected]} onSaveLog={saveLog}/>
      )}
      
      <HistoryList periods={data.periods} onDelete={deletePeriod} />
    </main>
    </>
  );
}