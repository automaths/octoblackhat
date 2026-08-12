import { getPomodoroSlots, type PomodoroCategory } from "./planning";

const weekStart = new Date(2026, 4, 4, 0, 0, 0, 0); // lundi 4 mai 2026 00:00 local
const now = new Date(2026, 4, 10, 23, 59, 0, 0); // dimanche 10 mai 2026 23:59 local

const slots = getPomodoroSlots(weekStart, now);

const byCategory = slots.reduce<Record<PomodoroCategory, number>>(
  (acc, s) => {
    acc[s.category] = (acc[s.category] ?? 0) + 1;
    return acc;
  },
  { société: 0, prospection: 0, sport: 0, sommeil: 0, cdi: 0 }
);

console.log(`Total slots: ${slots.length}`);
console.log("By category:", byCategory);
console.log("First 3 slots:", slots.slice(0, 3));
console.log("Last 3 slots:", slots.slice(-3));
