import { useState } from "react";
import Calendar from "./components/Calendar";
import { useCycleData } from "./hooks/useCycleData";
import DayPanel from "./components/DayPanel";
import PredictionCard from "./components/PredictionCard";
import HistoryList from "./components/HistoryList";
import TabBar from "./components/TabBar";
import Modal from "./components/Modal";
import { todayString } from "./lib/dates";

export default function App() {
  const { data, startPeriod, endPeriod, saveLog, deletePeriod} = useCycleData();
  const [selected, setSelected] = useState(null);
  const [page, setPage] = useState('home');
  const openPeriod = data.periods.find((p) => p.end === null);
   const selectedPeriod = data.periods.find(
    (p) => selected >= p.start && selected <= (p.end ?? todayString()),
  );
  

  return (
    <>
    <main className="space-y-4 max-w-sm p-4 pb-24 m-auto">
      <header>
        <h2 className=" text-primary font-heading text-2xl">Dalaw</h2>
      </header>
      {page === "home" && <>
      <PredictionCard periods = {data.periods}/>
      <Calendar periods={data.periods} selected={selected} onSelect={setSelected} />
      {selected && (
        <Modal onClose={() => setSelected(null)}><DayPanel period = {selectedPeriod} onDelete={deletePeriod} key = {selected} openStart = {openPeriod?.start} day = {selected} onStart={startPeriod} onEnd={endPeriod} log = {data.logs[selected]} onSaveLog={saveLog}/></Modal>
      )}</>}
      {page === 'history' && 
      <HistoryList periods={data.periods} onDelete={deletePeriod} />}
      {page === 'settings' && 
      <div className="card">
        Coming soon...
      </div>}
      <TabBar page={page} onChange={setPage}/>
    </main>
    </>
  );
}