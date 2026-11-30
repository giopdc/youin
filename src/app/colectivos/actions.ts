"use server";
import { createClient } from "@/lib/supabase/server";
import { parseCollective } from "@/lib/collectives";
import { getI18n } from "@/i18n/server";

export type CollectiveState = { error?: string; ok?: string; values?: Record<string, string> };

const FIELDS = ["collective", "contact_name", "email", "phone", "instagram", "next_event", "ticket_url", "offer", "message"];

export async function sendCollective(_: CollectiveState, formData: FormData): Promise<CollectiveState> {
  const get = (k: string) => String(formData.get(k) ?? "");
  const values = Object.fromEntries(FIELDS.map((k) => [k, get(k)]));
  // Campo trampa: las personas no lo ven; los robots lo rellenan.
  const { locale, t } = await getI18n();
  if (get("website")) return { ok: "OK" };
  const { data, error } = parseCollective(get, locale);
  if (!data) return { error, values };
  const supabase = await createClient();
  const { error: dbError } = await supabase.from("collective_requests").insert(data);
  if (dbError) return { error: t("collab.sendError"), values };
  return { ok: t("collab.sent", { email: data.email }) };
}
