import type { EventRow } from "@/lib/types";
import { formatEventDate } from "@/lib/time";
import { lineupByStage } from "@/lib/event-text";
import { offerOf, ticketerName, linkTarget } from "@/lib/offer";
import { siteUrl } from "@/config/site";
import { mapsLink } from "@/lib/maps";
import { HypeVideos } from "./HypeVideos";
import { Poster } from "./Poster";

// Ficha, en este orden: cabecera, lista, programa de promotores, line-up por salas, tu plan y lo práctico.
export function EventDetail({
  event, top, program, actions, extra,
}: { event: EventRow; top?: React.ReactNode; program?: React.ReactNode; actions?: React.ReactNode; extra?: React.ReactNode }) {
  const date = formatEventDate(event.starts_at, event.ends_at);
  const stages = lineupByStage(event);
  const access = (event.access_conditions ?? "").split("\n").map((l) => l.trim()).filter(Boolean);
  const offer = offerOf(event);
  const maps = mapsLink(event);
  return (
    <article className="ficha">
      <div className="ficha-media desktop-only"><Poster event={event} size="hero" /></div>
      <div className="ficha-body">
        <header className="ficha-head">
          <h1>{event.title}</h1>
          {event.promoter && <p className="ficha-promoter">{event.promoter}</p>}
          <div className="facts-row">
            {date && <span>{date}</span>}
            {event.venue && <span>{event.venue}</span>}
            {event.min_age != null && <span>+{event.min_age}</span>}
          </div>
          {event.address && <p className="muted small" style={{ margin: 0 }}>{[event.address, event.city].filter(Boolean).join(", ")}</p>}
          {maps && (
            <a className="btn ghost sm maps-link" href={maps} target="_blank" rel="noopener noreferrer">
              <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"/></svg>
              Cómo llegar
            </a>
          )}
        </header>

        {offer && (
          <section className="card offer-block" id="oferta" aria-labelledby="h-oferta">
            <h2 id="h-oferta" className="offer-text">{offer.text}</h2>
            {offer.conditions && <p className="small pre">{offer.conditions}</p>}
            {offer.url && (
              <>
                <a className="btn primary block big" href={offer.url} {...linkTarget(offer.url, siteUrl())}>{offer.cta}</a>
                {!offer.url.startsWith(siteUrl()) && <p className="offer-where">Te llevamos a {ticketerName(offer.url)} para completarlo.</p>}
              </>
            )}
          </section>
        )}

        <HypeVideos videos={event.videos ?? []} title={event.title} />

        {top}
        {program}

        {stages.length > 0 && (
          <section aria-labelledby="lineup" className="lineup-block">
            <h2 id="lineup" className="block-title">Line-up</h2>
            <div className={`stages${stages.length > 1 ? " two" : ""}`}>
              {stages.map((s, i) => (
                <div className="stage" key={i}>
                  {(s.name || s.time) && (
                    <div className="stage-head">
                      {s.name && <span className="stage-name">{s.name}</span>}
                      {s.time && <span className="stage-time">{s.time}</span>}
                    </div>
                  )}
                  <ul className="lineup">{s.artists.map((a, j) => <li key={j}>{a}</li>)}</ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {event.recommendation && (
          <aside className="gio-note" aria-label="Por qué ir">
            <h2 className="block-title">Por qué ir</h2>
            <p className="pre">{event.recommendation}</p>
          </aside>
        )}

        {actions}

        <div className="mobile-only"><Poster event={event} size="hero" /></div>

        {(access.length > 0 || event.description) && (
          <section className="card" aria-labelledby="antes">
            <h2 id="antes" className="block-title">Antes de ir</h2>
            {access.length > 0 && <ul className="checks">{access.map((a) => <li key={a}>{a}</li>)}</ul>}
            {event.description && <p className="pre small muted" style={{ margin: access.length ? "10px 0 0" : 0 }}>{event.description}</p>}
          </section>
        )}
        {extra}
      </div>
    </article>
  );
}
