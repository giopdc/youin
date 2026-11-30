import type { EventRow } from "@/lib/types";
import { madridParts } from "@/lib/time";
import { SubmitButton } from "@/components/SubmitButton";
import { OFFER_TYPES } from "@/lib/offer";
import { PosterAccent } from "./PosterAccent";

function Field({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) {
  return (
    <label className="field">
      <span className="lbl">{label}</span>
      {children}
      {hint && <span className="small muted">{hint}</span>}
    </label>
  );
}

export function EventForm({ event, action, submitLabel }: { event?: EventRow; action: (fd: FormData) => Promise<void>; submitLabel: string }) {
  const s = madridParts(event?.starts_at ?? null);
  const e = madridParts(event?.ends_at ?? null);
  return (
    <form action={action} className="stack" encType="multipart/form-data">
      {event && <input type="hidden" name="id" value={event.id} />}
      <fieldset className="stack">
        <legend>Datos básicos</legend>
        <Field label="Título *"><input type="text" name="title" required defaultValue={event?.title} maxLength={160} /></Field>
        <Field label="Colectivo" hint="Quién organiza la fiesta. Sale en el calendario, el listado y la ficha."><input type="text" name="promoter" defaultValue={event?.promoter ?? ""} placeholder="Elenco, theBasement…" /></Field>
        <div className="grid2">
          <Field label="Fecha" hint="Hora de Madrid. Obligatoria para publicar."><input type="date" name="date" defaultValue={s.date} /></Field>
          <div className="grid2">
            <Field label="Inicio"><input type="time" name="start_time" defaultValue={s.time} /></Field>
            <Field label="Fin" hint="Si es antes del inicio, se entiende al día siguiente."><input type="time" name="end_time" defaultValue={e.time} /></Field>
          </div>
        </div>
        <div className="grid2">
          <Field label="Sala"><input type="text" name="venue" defaultValue={event?.venue ?? ""} /></Field>
          <Field label="Ciudad"><input type="text" name="city" defaultValue={event?.city ?? "Valencia"} /></Field>
        </div>
        <Field label="Dirección"><input type="text" name="address" defaultValue={event?.address ?? ""} /></Field>
        <Field label="Enlace de Google Maps (opcional)" hint="Pega el enlace de «Compartir» de Google Maps si quieres el punto exacto. Si lo dejas vacío, «Cómo llegar» busca la sala, la dirección y la ciudad.">
          <input type="url" name="maps_url" defaultValue={event?.maps_url ?? ""} placeholder="https://maps.app.goo.gl/…" pattern="https://.+" />
        </Field>
      </fieldset>

      <fieldset className="stack">
        <legend>Cartel y contenido</legend>
        {event?.poster_url && (
          <div className="stack">
            <img src={event.poster_url} alt="Cartel actual" style={{ maxHeight: 200, width: "auto", borderRadius: 8 }} />
            <label className="check"><input type="checkbox" name="remove_poster" /> Quitar cartel</label>
          </div>
        )}
        <Field label="Subir cartel" hint="JPG, PNG o WebP, máximo 5 MB."><input type="file" name="poster_file" accept="image/jpeg,image/png,image/webp,image/gif" /></Field>
        <Field label="…o dirección del cartel (https)"><input type="url" name="poster_url" defaultValue={event?.poster_url ?? ""} /></Field>
        <Field label="Color del cartel" hint="Se calcula solo a partir del cartel. La ficha lo usa en el título, la oferta, el line-up y el botón.">
          <PosterAccent initial={event?.accent_color ?? null} posterUrl={event?.poster_url ?? null} />
        </Field>
        <Field label="Descripción"><textarea name="description" defaultValue={event?.description ?? ""} /></Field>
        <Field label="Por qué ir (opcional)" hint="Una frase que anime a venir. Sale en la ficha y marca la fiesta como «Recomendada»."><textarea name="recommendation" defaultValue={event?.recommendation ?? ""} maxLength={400} /></Field>
        <Field label="Line-up" hint="Un artista por línea. Para separar por salas, escribe antes una línea que empiece por # con la sala y su horario. Ej.: # La Sala · 20:00 – 04:00"><textarea name="artists" defaultValue={event?.artists ?? ""} /></Field>
        <div className="grid2">
          <Field label="Edad mínima"><input type="number" name="min_age" min={0} max={99} inputMode="numeric" defaultValue={event?.min_age ?? ""} /></Field>
        </div>
        <Field label="Vídeos (opcional)" hint="Uno por línea: dirección del vídeo .mp4 y, si quieres, la de su imagen separada por un espacio. Se reproducen en silencio en la ficha.">
          <textarea name="videos" defaultValue={(event?.videos ?? []).map((v) => [v.src, v.poster].filter(Boolean).join(" ")).join("\n")} />
        </Field>
        <Field label="Condiciones de acceso"><textarea name="access_conditions" defaultValue={event?.access_conditions ?? ""} /></Field>
      </fieldset>

      <fieldset className="stack">
        <legend>Oferta para la comunidad</legend>
        <p className="small muted" style={{ margin: 0 }}>La ventaja que esta fiesta da a la gente de You In. Las fiestas con oferta se destacan en el calendario.</p>
        <Field label="Tipo de oferta">
          <select name="offer_type" defaultValue={event?.offer_type ?? ""}>
            <option value="">Sin oferta</option>
            {OFFER_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
          </select>
        </Field>
        <Field label="Texto de la oferta" hint="Se muestra tal cual lo escribas. Ej.: Lista gratis hasta la 01:00"><input type="text" name="offer_text" maxLength={120} defaultValue={event?.offer_text ?? ""} /></Field>
        <Field label="Condiciones de la oferta"><textarea name="offer_conditions" defaultValue={event?.offer_conditions ?? ""} placeholder="+18 · Presenta tu DNI · Hasta completar aforo" /></Field>
        <Field label="Enlace a la ticketera o a la lista" hint="La página de la fiesta en Xceed, Fourvenues… (https://). El botón dirá «Apuntarme a la lista», «Conseguir el descuento» o «Comprar entradas» según el tipo de oferta.">
          <input type="url" name="offer_url" defaultValue={event?.offer_url ?? ""} placeholder="https://…" />
        </Field>
      </fieldset>

      <fieldset className="stack">
        <legend>Después del evento (opcional)</legend>
        <p className="small muted" style={{ margin: 0 }}>Un menú de cena o un plan para después. Sale en la ficha con su imagen.</p>
        <Field label="Título" hint="Ej.: Cena después del tardeo · Menú Picaeta de la Terreta"><input type="text" name="menu_title" maxLength={120} defaultValue={event?.menu_title ?? ""} /></Field>
        <Field label="Texto"><textarea name="menu_text" defaultValue={event?.menu_text ?? ""} /></Field>
        <Field label="Imagen (https)"><input type="url" name="menu_image_url" defaultValue={event?.menu_image_url ?? ""} placeholder="https://" pattern="https://.+" /></Field>
        <Field label="Título (EN)"><input type="text" name="menu_title_en" maxLength={120} defaultValue={event?.menu_title_en ?? ""} /></Field>
        <Field label="Texto (EN)"><textarea name="menu_text_en" defaultValue={event?.menu_text_en ?? ""} /></Field>
      </fieldset>

      <details className="stack">
        <summary>Textos en inglés (opcional)</summary>
        <p className="small muted" style={{ margin: 0 }}>Para la versión en inglés de la web. Si los dejas vacíos, se muestra el texto en español.</p>
        <Field label="Descripción (EN)"><textarea name="description_en" defaultValue={event?.description_en ?? ""} /></Field>
        <Field label="Texto de la oferta (EN)"><input type="text" name="offer_text_en" maxLength={120} defaultValue={event?.offer_text_en ?? ""} /></Field>
        <Field label="Condiciones de la oferta (EN)"><textarea name="offer_conditions_en" defaultValue={event?.offer_conditions_en ?? ""} /></Field>
        <Field label="Antes de ir (EN)"><textarea name="access_conditions_en" defaultValue={event?.access_conditions_en ?? ""} /></Field>
        <Field label="Por qué ir (EN)"><textarea name="recommendation_en" maxLength={400} defaultValue={event?.recommendation_en ?? ""} /></Field>
      </details>

      <fieldset className="stack">
        <legend>Inscripción (eventos gratuitos)</legend>
        <label className="check"><input type="checkbox" name="rsvp_enabled" defaultChecked={Boolean(event?.rsvp_enabled)} /> Mostrar el formulario «Apúntate» en la ficha</label>
        <p className="small muted" style={{ margin: 0 }}>Pide nombre, móvil, correo, hora de llegada, si se quedan a cenar y cuántas personas vienen. Las respuestas, en Admin → Inscripciones.</p>
      </fieldset>

      <fieldset className="stack">
        <legend>Comprar entrada</legend>
        <Field label="Enlace oficial de venta de entradas" hint="La página de compra en Xceed, Fourvenues o la web de la sala (https://). Si lo dejas vacío no aparece el botón «Comprar entradas».">
          <input type="url" name="ticket_url" defaultValue={event?.ticket_url ?? ""} placeholder="https://" pattern="https://.+" title="Debe empezar por https://" />
        </Field>
      </fieldset>

      <fieldset className="stack">
        <legend>Lista</legend>
        <label className="check"><input type="checkbox" name="guestlist_enabled" defaultChecked={event?.guestlist_enabled ?? false} /> Mostrar «Apuntarme a la lista»</label>
        <label className="check"><input type="checkbox" name="guestlist_open" defaultChecked={event?.guestlist_open ?? true} /> Lista abierta a nuevas solicitudes</label>
        <label className="check"><input type="checkbox" name="guestlist_auto_confirm" defaultChecked={event?.guestlist_auto_confirm ?? false} /> Confirmar al momento (sin revisar una a una)</label>
        <Field label="Ventaja de la lista" hint="Corta y clara. Sale en grande en portada y ficha. Ej.: Gratis hasta las 21:30"><input type="text" name="guestlist_perk" maxLength={80} defaultValue={event?.guestlist_perk ?? ""} /></Field>
        <Field label="Condiciones de la lista" hint="Se muestran junto al botón."><textarea name="guestlist_conditions" defaultValue={event?.guestlist_conditions ?? ""} /></Field>
      </fieldset>

      <fieldset className="stack">
        <legend>Compartir y ganar (recompensas)</legend>
        <label className="check"><input type="checkbox" name="rewards_enabled" defaultChecked={event?.rewards_enabled ?? false} /> Mostrar «Quiero compartir y ganar una invitación»</label>
        <label className="check"><input type="checkbox" name="rewards_open" defaultChecked={event?.rewards_open ?? true} /> Programa abierto a nuevas inscripciones</label>
        <div className="grid2">
          <Field label="Entradas por invitación"><input type="number" name="reward_threshold" min={1} required inputMode="numeric" defaultValue={event?.reward_threshold ?? 5} /></Field>
          <Field label="Límite de invitaciones por persona" hint="Vacío = sin límite."><input type="number" name="reward_cap" min={1} inputMode="numeric" defaultValue={event?.reward_cap ?? ""} /></Field>
        </div>
        <Field label="Condiciones de las recompensas"><textarea name="rewards_conditions" defaultValue={event?.rewards_conditions ?? ""} /></Field>
      </fieldset>

      <SubmitButton className="btn primary block">{submitLabel}</SubmitButton>
    </form>
  );
}
