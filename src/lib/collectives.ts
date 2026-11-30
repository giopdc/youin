import { normalizePhone } from "./profile";
import { translator } from "@/i18n/messages";
import type { Locale } from "@/i18n/locale";

// Formulario «Para colectivos»: valida y limpia lo que envía un colectivo.
export type CollectiveInput = {
  collective: string; contact_name: string; email: string; phone: string | null; instagram: string | null;
  next_event: string | null; ticket_url: string | null; offer: string | null; message: string | null;
};

const opt = (v: string, max: number) => { const s = v.trim(); return s ? s.slice(0, max) : null; };

export function parseCollective(get: (k: string) => string, locale: Locale = "es"): { data?: CollectiveInput; error?: string } {
  const t = translator(locale);
  const collective = get("collective").trim();
  const contact_name = get("contact_name").trim();
  const email = get("email").trim().toLowerCase();
  if (!collective || collective.length > 120) return { error: t("collab.errCollective") };
  if (!contact_name || contact_name.length > 120) return { error: t("collab.errName") };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) return { error: t("common.emailInvalid") };
  const phoneRaw = get("phone").trim();
  const phone = phoneRaw ? normalizePhone(phoneRaw) : null;
  if (phoneRaw && !phone) return { error: t("common.phoneInvalid") };
  const ig = get("instagram").trim().replace(/^https?:\/\/(www\.)?instagram\.com\//i, "").replace(/^@/, "").replace(/\/.*$/, "");
  if (ig && !/^[A-Za-z0-9._]{1,30}$/.test(ig)) return { error: t("collab.errInstagram") };
  const url = get("ticket_url").trim();
  if (url && (!/^https:\/\/\S+$/i.test(url) || url.length > 500)) return { error: t("collab.errUrl") };
  return {
    data: {
      collective, contact_name, email, phone, instagram: ig ? `@${ig}` : null,
      next_event: opt(get("next_event"), 300), ticket_url: url || null, offer: opt(get("offer"), 200), message: opt(get("message"), 1500),
    },
  };
}
