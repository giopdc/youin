import { TIME_ZONE } from "@/config/site";
import { madridParts } from "@/lib/time";

// Calendario mensual en hora de Madrid, semanas de lunes a domingo.
// Una fiesta se muestra en la fecha en que empieza, aunque acabe de madrugada al día siguiente.

export type YearMonth = { year: number; month: number }; // month: 1–12

/** «AAAA-MM-DD» de Madrid en que empieza la fiesta. */
export function startDateKey(iso: string | null): string | null {
  return iso ? madridParts(iso).date || null : null;
}

export function todayKey(now = new Date()): string {
  return madridParts(now.toISOString()).date;
}

export const isDateKey = (s: string | undefined | null): s is string => !!s && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(`${s}T00:00:00Z`));

export function monthOf(key: string): YearMonth {
  return { year: Number(key.slice(0, 4)), month: Number(key.slice(5, 7)) };
}

export function addMonths(ym: YearMonth, n: number): YearMonth {
  const i = ym.year * 12 + (ym.month - 1) + n;
  return { year: Math.floor(i / 12), month: (i % 12) + 1 };
}

const pad = (n: number) => String(n).padStart(2, "0");
const keyOf = (d: Date) => `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;

export type Cell = { key: string; day: number; inMonth: boolean };

/** Semanas completas (lunes a domingo) que cubren el mes. */
export function monthWeeks({ year, month }: YearMonth): Cell[][] {
  const first = new Date(Date.UTC(year, month - 1, 1));
  const back = (first.getUTCDay() + 6) % 7; // lunes = 0
  const cursor = new Date(Date.UTC(year, month - 1, 1 - back));
  const weeks: Cell[][] = [];
  do {
    const week: Cell[] = [];
    for (let i = 0; i < 7; i++) {
      week.push({ key: keyOf(cursor), day: cursor.getUTCDate(), inMonth: cursor.getUTCMonth() === month - 1 });
      cursor.setUTCDate(cursor.getUTCDate() + 1);
    }
    weeks.push(week);
  } while (cursor.getUTCMonth() === month - 1 && cursor.getUTCFullYear() === year);
  return weeks;
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const fmtCache = new Map<string, Intl.DateTimeFormat>();
const fmt = (l: "es" | "en", o: Intl.DateTimeFormatOptions) => {
  const k = l + JSON.stringify(o);
  if (!fmtCache.has(k)) fmtCache.set(k, new Intl.DateTimeFormat(l === "en" ? "en-GB" : "es-ES", { timeZone: "UTC", ...o }));
  return fmtCache.get(k)!;
};

/** «Diciembre de 2026» / «December 2026». */
export function monthLabel({ year, month }: YearMonth, locale: "es" | "en" = "es"): string {
  return cap(fmt(locale, { month: "long", year: "numeric" }).format(new Date(Date.UTC(year, month - 1, 15))));
}

/** «Lunes, 7 de diciembre» / «Monday 7 December». */
export function dayLabel(key: string, locale: "es" | "en" = "es"): string {
  return cap(fmt(locale, { weekday: "long", day: "numeric", month: "long" }).format(new Date(`${key}T12:00:00Z`)));
}

export const WEEKDAYS = ["L", "M", "X", "J", "V", "S", "D"];
export const WEEKDAYS_EN = ["M", "T", "W", "T", "F", "S", "S"];
export const WEEKDAYS_LONG_EN = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
export const WEEKDAYS_LONG = ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"];

/** Agrupa las fiestas por su fecha de inicio, en orden de hora. */
export function byStartDate<T extends { starts_at: string | null }>(events: T[]): Map<string, T[]> {
  const out = new Map<string, T[]>();
  for (const e of [...events].sort((a, b) => (a.starts_at ?? "").localeCompare(b.starts_at ?? ""))) {
    const k = startDateKey(e.starts_at);
    if (!k) continue;
    out.set(k, [...(out.get(k) ?? []), e]);
  }
  return out;
}

/** Nombre corto para la casilla: lo que va antes de « · » o « | ». */
export function shortTitle(title: string): string {
  return title.split(/\s+[·|]\s+/)[0].trim();
}

/** Fechas del fin de semana (viernes a domingo) que quedan desde «today», incluido. */
export function weekendKeys(today: string): string[] {
  const base = new Date(`${today}T12:00:00Z`);
  const wd = (base.getUTCDay() + 6) % 7; // lunes = 0
  const out: string[] = [];
  for (let i = 4; i <= 6; i++) {
    const off = i - wd;
    if (off < 0) continue;
    out.push(new Date(base.getTime() + off * 86400_000).toISOString().slice(0, 10));
  }
  return out;
}

/** «Esta noche» o «Mañana» si la fiesta empieza hoy o mañana (hora de Madrid); si no, null. */
export function soonLabel(startsAt: string | null, today: string): "Esta noche" | "Mañana" | null {
  const k = startDateKey(startsAt);
  if (!k) return null;
  if (k === today) return "Esta noche";
  const tomorrow = new Date(Date.parse(`${today}T12:00:00Z`) + 86400_000).toISOString().slice(0, 10);
  return k === tomorrow ? "Mañana" : null;
}

export { TIME_ZONE };
