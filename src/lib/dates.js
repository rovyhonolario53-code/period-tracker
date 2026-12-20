const pad = (n) => String(n).padStart(2, 0);

export function toDateString(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function parseDate(str) {
  const [y, m, d] = str.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function todayString() {
  return toDateString(new Date());
}

export function addDays(str, n) {
  const d = parseDate(str);
  d.setDate(d.getDate() + n);
  return toDateString(d);
}

export function diffInDays(d1, d2) {
    const [ay, am, ad] = d1.split("-").map(Number);
    const [by, bm, bd] = d2.split("-").map(Number);
    const mA = Date.UTC(ay, am - 1, ad);
    const mB = Date.UTC(by, bm - 1 , bd);
    return Math.round((mB - mA) / 86400000);
}

export function formatDate(str) {
    const d = parseDate(str);
    return d.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
    })
}

export function getMonthGrid(year, month) {
    const first = new Date(year, month, 1);
    const start = new Date(year, month, 1 - first.getDay());
    return Array.from({length: 42}, (_, i) => {
        const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
        return {date: toDateString(d), inMonth: d.getMonth() === month}
    })
}

