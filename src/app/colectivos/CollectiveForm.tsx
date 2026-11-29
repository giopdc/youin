"use client";
import { useActionState } from "react";
import { SubmitButton } from "@/components/SubmitButton";
import { sendCollective } from "./actions";

export function CollectiveForm() {
  const [state, action] = useActionState(sendCollective, {});
  if (state.ok) return <div className="notice ok" role="status">{state.ok}</div>;
  const v = state.values ?? {};
  return (
    <form action={action} className="stack collab-form">
      {state.error && <div className="notice err" role="alert">{state.error}</div>}
      <div className="collab-grid">
        <label><span className="lbl">Colectivo</span>
          <input type="text" name="collective" required maxLength={120} autoComplete="organization" defaultValue={v.collective} />
        </label>
        <label><span className="lbl">Tu nombre</span>
          <input type="text" name="contact_name" required maxLength={120} autoComplete="name" defaultValue={v.contact_name} />
        </label>
        <label><span className="lbl">Correo</span>
          <input type="email" name="email" required autoComplete="email" inputMode="email" defaultValue={v.email} />
        </label>
        <label><span className="lbl">WhatsApp o teléfono <span className="opt">(opcional)</span></span>
          <input type="tel" name="phone" autoComplete="tel" inputMode="tel" maxLength={24} defaultValue={v.phone} />
        </label>
        <label><span className="lbl">Instagram del colectivo <span className="opt">(opcional)</span></span>
          <input type="text" name="instagram" maxLength={80} autoCapitalize="none" spellCheck={false} placeholder="@tucolectivo" defaultValue={v.instagram} />
        </label>
        <label><span className="lbl">Enlace a la ticketera <span className="opt">(opcional)</span></span>
          <input type="url" name="ticket_url" maxLength={500} inputMode="url" placeholder="https://" defaultValue={v.ticket_url} />
        </label>
      </div>
      <label><span className="lbl">Próxima fiesta <span className="opt">(opcional)</span></span>
        <input type="text" name="next_event" maxLength={300} placeholder="Nombre, fecha y sala" defaultValue={v.next_event} />
      </label>
      <label><span className="lbl">Ventaja para la comunidad <span className="opt">(opcional)</span></span>
        <input type="text" name="offer" maxLength={200} placeholder="Por ejemplo: lista gratis hasta la 01:00" defaultValue={v.offer} />
      </label>
      <label><span className="lbl">Algo más <span className="opt">(opcional)</span></span>
        <textarea name="message" maxLength={1500} rows={4} defaultValue={v.message} />
      </label>
      <label className="trap" aria-hidden="true">Web<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      <p className="small muted">Usamos estos datos solo para contactarte y publicar tu fiesta.</p>
      <SubmitButton className="btn invite big" pendingText="Enviando…">Enviar solicitud</SubmitButton>
    </form>
  );
}
