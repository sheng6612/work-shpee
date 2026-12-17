import type { Shift } from "./types";

export const SHIFTS: Shift[] = [
  { label: "17:30 - 22:30", value: "17:30-22:30" },
  { label: "18:00 - 22:00", value: "18:00-22:00" },
  { label: "18:30 - 22:30", value: "18:30-22:30" },
  { label: "休", value: "休" },
];

export const WEEK_DAYS = [
  "星期一",
  "星期二",
  "星期三",
  "星期四",
  "星期五",
  "星期六",
  "星期日",
] as const;
