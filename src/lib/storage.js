const KEY = "period-tracker-data";

export function saveData(data) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {}
}

export function loadData() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { periods: [], logs: {} };
    return JSON.parse(raw);
  } catch {
    return { periods: [], logs: {} };
  }
}
