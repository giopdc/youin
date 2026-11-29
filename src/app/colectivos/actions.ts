"use server";
import { createClient } from "@/lib/supabase/server";
import { parseCollective } from "@/lib/collectives";

export type CollectiveState = { error?: string; ok?: string; values?: Record<string, string> };

const FIELDS = ["collective", "contact_name", "email", "phone", "instagram", "next_event", "ticket_url", "offer", "message"];

export async function sendCollective(_: CollectiveState, formData: FormData): Promise<CollectiveState> {
  const get = (k: string) => String(formData.get(k) ?? "");
  const values = Object.fromEntries(FIELDS.map((k) => [k, get(k)]));
  // Campo trampa: las personas no lo ven; los robots lo rellenan.
  if (get("website")) return { ok: "Solicitud enviada." };
  const { data, error } = parseCollective(get);
  if (!data) return { error, values };
  const supabase = await createClient();
  const { error: dbError } = await supabase.from("collective_requests").insert(data);
  if (dbError) return { error: "No hemos podido enviar la solicitud. Inténtalo de nuevo en unos minutos.", values };
  return { ok: `Solicitud enviada. Te escribiremos a ${data.email} para cerrar los datos de la fiesta.` };
}
