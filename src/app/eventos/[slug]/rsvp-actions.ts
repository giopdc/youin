"use server";
import { createClient } from "@/lib/supabase/server";
import { arrivalSlots, DINNER, parseRsvp } from "@/lib/rsvp";
import { appendToSheet } from "@/lib/sheets";
import { formatEventDate } from "@/lib/time";
import { getI18n } from "@/i18n/server";

export type RsvpState = { ok?: string; error?: string; values?: Record<string, string> };
const FIELDS = ["full_name", "email", "phone", "arrival_time", "dinner", "party_size"];

export async function sendRsvp(_: RsvpState, formData: FormData): Promise<RsvpState> {
  const get = (k: string) => String(formData.get(k) ?? "");
  const values = Object.fromEntries(FIELDS.map((k) => [k, get(k)]));
  const { locale, t } = await getI18n();
  if (get("website")) return { ok: "OK" }; // campo trampa para robots
  const supabase = await createClient();
  const { data: ev } = await supabase.from("events").select("id, title, starts_at, ends_at, rsvp_enabled")
    .eq("slug", get("slug")).eq("status", "published").maybeSingle();
  if (!ev || !ev.rsvp_enabled) return { error: t("rsvp.closed"), values };
  const { data, error } = parseRsvp(get, arrivalSlots(ev.starts_at, ev.ends_at), locale);
  if (!data) return { error, values };
  const { error: dbError } = await supabase.from("event_rsvps").insert({ event_id: ev.id, ...data });
  if (dbError) {
    if (dbError.code === "23505") return { error: t("rsvp.duplicate"), values };
    return { error: t("rsvp.saveError"), values };
  }
  await appendToSheet("inscripciones", {
    evento: ev.title,
    fecha_evento: formatEventDate(ev.starts_at, ev.ends_at),
    nombre: data.full_name, correo: data.email, telefono: data.phone,
    hora_llegada: data.arrival_time,
    cena_despues: DINNER.find((d) => d.value === data.dinner)!.label,
    personas: data.party_size,
  });
  return { ok: data.party_size === 1 ? t("rsvp.ok1", { t: data.arrival_time }) : t("rsvp.okN", { n: data.party_size, t: data.arrival_time }) };
}
