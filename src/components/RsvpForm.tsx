"use client";
import { useActionState } from "react";
import { sendRsvp, type RsvpState } from "@/app/eventos/[slug]/rsvp-actions";
import { DINNER } from "@/lib/rsvp";
import { useI18n } from "@/i18n/client";
import { SubmitButton } from "./SubmitButton";

// Inscripción a un evento gratuito: sin cuenta, en un solo paso.
export function RsvpForm({ slug, slots, note }: { slug: string; slots: string[]; note?: string | null }) {
  const { t } = useI18n();
  const [state, action] = useActionState<RsvpState, FormData>(sendRsvp, {});
  if (state.ok) return <div className="notice ok" role="status">{state.ok}</div>;
  const v = state.values ?? {};
  return (
    <form action={action} className="stack rsvp-form">
      {state.error && <div className="notice err" role="alert">{state.error}</div>}
      <input type="hidden" name="slug" value={slug} />
      <div className="collab-grid">
        <label><span className="lbl">{t("common.fullName")}</span><input type="text" name="full_name" required maxLength={120} autoComplete="name" defaultValue={v.full_name} /></label>
        <label><span className="lbl">{t("common.mobile")}</span><input type="tel" name="phone" required autoComplete="tel" inputMode="tel" maxLength={24} defaultValue={v.phone} /></label>
        <label><span className="lbl">{t("common.email")}</span><input type="email" name="email" required autoComplete="email" inputMode="email" defaultValue={v.email} /></label>
        <label><span className="lbl">{t("rsvp.when")}</span>
          <select name="arrival_time" required defaultValue={v.arrival_time ?? ""}>
            <option value="" disabled>{t("rsvp.pickTime")}</option>
            {slots.map((s) => <option key={s} value={s}>{t("rsvp.around", { t: s })}</option>)}
          </select>
        </label>
        <label><span className="lbl">{t("rsvp.people")}</span>
          <select name="party_size" required defaultValue={v.party_size ?? "1"}>
            {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => <option key={n} value={n}>{n}</option>)}
          </select>
        </label>
      </div>
      <fieldset className="styles-pick">
        <legend>{t("rsvp.dinner")}</legend>
        <div className="styles-grid">
          {DINNER.map((d) => (
            <label key={d.value} className="style-chip">
              <input type="radio" name="dinner" value={d.value} required defaultChecked={v.dinner === d.value} />
              <span>{t(d.value === "si" ? "rsvp.dinnerYes" : d.value === "quiza" ? "rsvp.dinnerMaybe" : "rsvp.dinnerNo")}</span>
            </label>
          ))}
        </div>
      </fieldset>
      {note && <p className="small muted" style={{ margin: 0 }}>{note}</p>}
      <label className="trap" aria-hidden="true">Web<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      <p className="small muted" style={{ margin: 0 }}>{t("rsvp.privacy")}</p>
      <SubmitButton className="btn invite big" pendingText={t("rsvp.submitting")}>{t("rsvp.submit")}</SubmitButton>
    </form>
  );
}
