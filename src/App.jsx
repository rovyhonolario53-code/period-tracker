import { useState } from "react";
import Calendar from "./components/Calendar";
import { useCycleData } from "./hooks/useCycleData";

export default function App() {
  const { data } = useCycleData();
  const [selected, setSelected] = useState(null);

  return (
    <>
      <Calendar periods={data.periods} selected={selected} onSelect={setSelected} />
      <p>Selected: {selected ?? "none"}</p>
    </>
  );
}