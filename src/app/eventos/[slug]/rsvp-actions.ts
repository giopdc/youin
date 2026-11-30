"use server";
import { createClient } from "@/lib/supabase/server";
import { arrivalSlots, DINNER, parseRsvp } from "@/lib/rsvp";
import { appendToSheet } from "@/lib/sheets";
import { formatEventDate } from "@/lib/time";

export type RsvpState = { ok?: string; error?: string; values?: Record<string, string> };
const FIELDS = ["full_name", "email", "phone", "arrival_time", "dinner", "party_size"];

export async function sendRsvp(_: RsvpState, formData: FormData): Promise<RsvpState> {
  const get = (k: string) => String(formData.get(k) ?? "");
  const values = Object.fromEntries(FIELDS.map((k) => [k, get(k)]));
  if (get("website")) return { ok: "Inscripción recibida." }; // campo trampa para robots
  const supabase = await createClient();
  const { data: ev } = await supabase.from("events").select("id, title, starts_at, ends_at, rsvp_enabled")
    .eq("slug", get("slug")).eq("status", "published").maybeSingle();
  if (!ev || !ev.rsvp_enabled) return { error: "Las inscripciones de este evento están cerradas.", values };
  const { data, error } = parseRsvp(get, arrivalSlots(ev.starts_at, ev.ends_at));
  if (!data) return { error, values };
  const { error: dbError } = await supabase.from("event_rsvps").insert({ event_id: ev.id, ...data });
  if (dbError) {
    if (dbError.code === "23505") return { error: "Ya hay una inscripción con ese correo para este evento.", values };
    return { error: "No hemos podido guardar tu inscripción. Inténtalo de nuevo en unos minutos.", values };
  }
  await appendToSheet("inscripciones", {
    evento: ev.title,
    fecha_evento: formatEventDate(ev.starts_at, ev.ends_at),
    nombre: data.full_name, correo: data.email, telefono: data.phone,
    hora_llegada: data.arrival_time,
    cena_despues: DINNER.find((d) => d.value === data.dinner)!.label,
    personas: data.party_size,
  });
  const people = data.party_size === 1 ? "1 persona" : `${data.party_size} personas`;
  return { ok: `Inscripción recibida: ${people}, llegada sobre las ${data.arrival_time}. ¡Nos vemos!` };
}
