import { useCycleData } from './hooks/useCycleData';

export default function App() {
  const { data, startPeriod } = useCycleData();
  return (
    <>
      <button onClick={() => startPeriod('2026-12-23')}>Start period</button>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </>
  );
}