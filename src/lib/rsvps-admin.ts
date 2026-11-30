import type { SupabaseClient } from "@supabase/supabase-js";

export type RsvpRow = { created_at: string; full_name: string; email: string; phone: string; arrival_time: string; dinner: string; party_size: number; event_id: string };
export type RsvpEvent = { id: string; title: string; slug: string; starts_at: string | null };

// Eventos con inscripción y sus inscripciones (solo administración, por RLS).
export async function loadRsvps(supabase: SupabaseClient, slug?: string | null) {
  const { data: evs } = await supabase.from("events").select("id, title, slug, starts_at").eq("rsvp_enabled", true).order("starts_at", { ascending: true });
  const events = (evs ?? []) as RsvpEvent[];
  const event = events.find((e) => e.slug === slug) ?? events[0] ?? null;
  if (!event) return { events, event: null, rows: [] as RsvpRow[] };
  const { data } = await supabase.from("event_rsvps").select("created_at, full_name, email, phone, arrival_time, dinner, party_size, event_id")
    .eq("event_id", event.id).order("created_at", { ascending: true });
  return { events, event, rows: (data ?? []) as RsvpRow[] };
}

export const DINNER_LABEL: Record<string, string> = { si: "Sí", quiza: "Puede", no: "No" };

export function summary(rows: RsvpRow[]) {
  const people = rows.reduce((n, r) => n + r.party_size, 0);
  const dinner = rows.filter((r) => r.dinner === "si").reduce((n, r) => n + r.party_size, 0);
  const maybe = rows.filter((r) => r.dinner === "quiza").reduce((n, r) => n + r.party_size, 0);
  const byTime = new Map<string, number>();
  for (const r of rows) byTime.set(r.arrival_time, (byTime.get(r.arrival_time) ?? 0) + r.party_size);
  return { signups: rows.length, people, dinner, maybe, byTime: [...byTime.entries()].sort(([a], [b]) => a.localeCompare(b)) };
}
