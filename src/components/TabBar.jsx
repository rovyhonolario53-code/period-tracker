import { House, Settings2, RotateCcwClock } from "lucide-react";

const TABS = [
  { id: "home", label: "Home", Icon: House },
  { id: "history", label: "History", Icon: RotateCcwClock },
  { id: "settings", label: "Settings", Icon: Settings2  },
];

export default function TabBar({ onChange, page }) {
  return (
    <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 w-fit max-w-[calc(100%-2rem)] bg-white shadow-xl flex justify-center gap-1 sm:gap-4 rounded-full items-center border-2 border-secondary">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          className={`${page === tab.id ? "bg-primary  text-white" : "text-ink/60"} px-3 sm:px-4 text-sm whitespace-nowrap font-medium rounded-full flex flex-col items-center min-w-20 sm:min-w-24 py-2`}
          onClick={() => onChange(tab.id)}
        >
          <tab.Icon size={20} />
          <span>{tab.label}</span>
        </button>
      ))}
    </nav>
  );
}
