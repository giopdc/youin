"use client";
import { useActionState } from "react";
import { sendRsvp, type RsvpState } from "@/app/eventos/[slug]/rsvp-actions";
import { DINNER } from "@/lib/rsvp";
import { SubmitButton } from "./SubmitButton";

// Inscripción a un evento gratuito: sin cuenta, en un solo paso.
export function RsvpForm({ slug, slots, note }: { slug: string; slots: string[]; note?: string | null }) {
  const [state, action] = useActionState<RsvpState, FormData>(sendRsvp, {});
  if (state.ok) return <div className="notice ok" role="status">{state.ok}</div>;
  const v = state.values ?? {};
  return (
    <form action={action} className="stack rsvp-form">
      {state.error && <div className="notice err" role="alert">{state.error}</div>}
      <input type="hidden" name="slug" value={slug} />
      <div className="collab-grid">
        <label><span className="lbl">Nombre completo</span><input type="text" name="full_name" required maxLength={120} autoComplete="name" defaultValue={v.full_name} /></label>
        <label><span className="lbl">Móvil</span><input type="tel" name="phone" required autoComplete="tel" inputMode="tel" maxLength={24} defaultValue={v.phone} /></label>
        <label><span className="lbl">Correo</span><input type="email" name="email" required autoComplete="email" inputMode="email" defaultValue={v.email} /></label>
        <label><span className="lbl">¿A qué hora piensas llegar?</span>
          <select name="arrival_time" required defaultValue={v.arrival_time ?? ""}>
            <option value="" disabled>Elige una hora</option>
            {slots.map((s) => <option key={s} value={s}>Sobre las {s}</option>)}
          </select>
        </label>
        <label><span className="lbl">¿Cuántas personas venís? (contándote)</span>
          <select name="party_size" required defaultValue={v.party_size ?? "1"}>
            {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => <option key={n} value={n}>{n}</option>)}
          </select>
        </label>
      </div>
      <fieldset className="styles-pick">
        <legend>¿Te interesaría quedarte a cenar después?</legend>
        <div className="styles-grid">
          {DINNER.map((d) => (
            <label key={d.value} className="style-chip">
              <input type="radio" name="dinner" value={d.value} required defaultChecked={v.dinner === d.value} />
              <span>{d.label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      {note && <p className="small muted" style={{ margin: 0 }}>{note}</p>}
      <label className="trap" aria-hidden="true">Web<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      <p className="small muted" style={{ margin: 0 }}>Usamos estos datos solo para organizar el evento y saber cuántos seremos.</p>
      <SubmitButton className="btn invite big" pendingText="Apuntándote…">Apuntarme</SubmitButton>
    </form>
  );
}
