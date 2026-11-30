import { normalizePhone } from "./profile";
import { madridParts } from "./time";
import { translator } from "@/i18n/messages";
import type { Locale } from "@/i18n/locale";

// Inscripción a eventos gratuitos: hora de llegada, cena posterior y personas.

export const DINNER = [
  { value: "si", label: "Sí" },
  { value: "quiza", label: "Puede" },
  { value: "no", label: "No" },
] as const;

/** Horas de llegada cada 30 min, desde el inicio hasta una hora antes del final (hora de Madrid). */
export function arrivalSlots(startsAt: string | null, endsAt: string | null): string[] {
  if (!startsAt) return [];
  const start = new Date(startsAt).getTime();
  const end = endsAt ? new Date(endsAt).getTime() : start + 4 * 3600_000;
  const out: string[] = [];
  for (let t = start; t <= end - 3600_000 && out.length < 24; t += 1800_000) out.push(madridParts(new Date(t).toISOString()).time);
  return out.length ? out : [madridParts(startsAt).time];
}

export type RsvpInput = { full_name: string; email: string; phone: string; arrival_time: string; dinner: "si" | "no" | "quiza"; party_size: number };

export function parseRsvp(get: (k: string) => string, slots: string[], locale: Locale = "es"): { data?: RsvpInput; error?: string } {
  const t = translator(locale);
  const full_name = get("full_name").trim();
  const email = get("email").trim().toLowerCase();
  if (!full_name || full_name.length > 120) return { error: t("rsvp.errName") };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) return { error: t("common.emailInvalid") };
  const phone = normalizePhone(get("phone"));
  if (!phone) return { error: t("common.mobileInvalid") };
  const arrival_time = get("arrival_time");
  if (!slots.includes(arrival_time)) return { error: t("rsvp.errTime") };
  const dinner = get("dinner") as RsvpInput["dinner"];
  if (!DINNER.some((d) => d.value === dinner)) return { error: t("rsvp.errDinner") };
  const party_size = Number(get("party_size"));
  if (!Number.isInteger(party_size) || party_size < 1 || party_size > 10) return { error: t("rsvp.errPeople") };
  return { data: { full_name, email, phone, arrival_time, dinner, party_size } };
}
