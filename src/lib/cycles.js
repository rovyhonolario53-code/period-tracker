import { addDays, diffInDays, todayString } from "./dates.js";

const PREDICTED_DAYS = 5;
const MIN_CYCLES = 2

export function getCycleLengths(periods) {
  const sorted = [...periods].sort((a, b) => a.start.localeCompare(b.start));
  const lengths = [];
  for (let i = 1; i < sorted.length; i++) {
    lengths.push(diffInDays(sorted[i - 1].start, sorted[i].start));
  }
  return lengths;
}

export function getAverageCycleLength(periods) {
  const lengths = getCycleLengths(periods);
  if (lengths.length < MIN_CYCLES) return null;
  const total = lengths.reduce((sum, n) => sum + n, 0);
  return Math.round(total / lengths.length);
}

export function predictNextPeriod(periods) {
  if (periods.length === 0) return null;
  const sorted = [...periods].sort((a, b) => a.start.localeCompare(b.start));
  const last = sorted[sorted.length - 1];
  const average = getAverageCycleLength(periods);
  const cycleLength = average ?? 28;
  return addDays(last.start, cycleLength);
}

export function getPeriodStatus(periods, date) {
  for (const p of periods) {
    const end = p.end ?? todayString();
    if (date >= p.start && date <= end) return "period";
  }

  const next = predictNextPeriod(periods);
  if (next !== null) {
    const nextEnd = addDays(next, PREDICTED_DAYS - 1);
    if (date >= next && date <= nextEnd) return "predicted";
  }
  return null;
}

export function getOvulationDate(cycleStart, cycleLength) {
  return addDays(cycleStart, cycleLength - 14);
}

export function getFertileWindow(cycleStart, cycleLength) {
  const ovulation = getOvulationDate(cycleStart, cycleLength);
  return { start: addDays(ovulation, -5), end: addDays(ovulation, 1) };
}

export function getCyclePhase(periods, date) {
  if (getPeriodStatus(periods, date) === "period") return "menstrual";

  const sorted = [...periods].sort((a, b) => a.start.localeCompare(b.start));
  const started = sorted.filter((p) => p.start <= date);
  if (started.length === 0) return null;
  const cycleStarted = started[started.length - 1].start;

  const cycleLength = getAverageCycleLength(periods) ?? 28;
  if (diffInDays(cycleStarted, date) >= cycleLength) return null;

  const ovulation = getOvulationDate(cycleStarted, cycleLength);
  const fertile = getFertileWindow(cycleStarted, cycleLength);

  if (date === ovulation) return "ovulation";
  if (date >= fertile.start && date <= fertile.end) return "fertile";
  if (date < fertile.start) return "follicular";
  return "luteal";
}
