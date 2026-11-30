"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import type { EventRow } from "@/lib/types";
import { dateBadge, formatEventDate } from "@/lib/time";
import { withArtists } from "@/lib/event-text";
import { offerOf, linkTarget } from "@/lib/offer";
import { siteUrl } from "@/config/site";
import { mapsLink } from "@/lib/maps";
import { soonLabel } from "@/lib/calendar";
import { useI18n } from "@/i18n/client";
import { Poster } from "./Poster";

const weekdayFmt = { es: new Intl.DateTimeFormat("es-ES", { timeZone: "Europe/Madrid", weekday: "short" }), en: new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Madrid", weekday: "short" }) };

// Listado de la portada como un flyer de club: una línea por fiesta.
// Al tocar una línea se abre ahí mismo (cartel, line-up y botones); con ratón,
// el cartel asoma junto al cursor al pasar por encima.
export function EventRows({ events, saved, today }: { events: EventRow[]; saved: Set<string>; today: string }) {
  const { locale, t } = useI18n();
  const [open, setOpen] = useState<string | null>(null);
  const [peek, setPeek] = useState<EventRow | null>(null);
  const peekRef = useRef<HTMLDivElement>(null);

  function move(e: React.MouseEvent) {
    const el = peekRef.current;
    if (el) el.style.transform = `translate(${e.clientX + 24}px, ${e.clientY - 120}px)`;
  }

  return (
    <>
      <ul className="rows" onMouseMove={move} onMouseLeave={() => setPeek(null)}>
        {events.map((e) => {
          const b = dateBadge(e.starts_at, locale);
          const offer = offerOf(e, locale);
          const isOpen = open === e.id;
          const artists = withArtists(e, 4, locale);
          const soon = soonLabel(e.starts_at, today);
          const wd = e.starts_at ? weekdayFmt[locale].format(new Date(e.starts_at)).replace(".", "") : "";
          return (
            <li key={e.id} className={`ev${offer ? " has-offer" : ""}${isOpen ? " open" : ""}`}
              onMouseEnter={() => setPeek(e.poster_url && !isOpen ? e : null)}>
              <button type="button" className="ev-head" aria-expanded={isOpen} aria-controls={`ev-${e.id}`}
                onClick={() => { setOpen(isOpen ? null : e.id); setPeek(null); }}>
                {b && (
                  <span className="ev-date" aria-hidden="true">
                    <b>{b.day}</b><span className={soon ? "ev-soon" : undefined}>{soon ? t(soon === "Esta noche" ? "home.tonight" : "home.tomorrow").toLowerCase() : `${wd} ${b.month}`}</span>
                  </span>
                )}
                <span className="ev-main">
                  <span className="ev-title">{e.title}</span>
                  <span className="ev-sub">{[e.venue, e.promoter].filter(Boolean).join(", ")}</span>
                  {offer && <span className="ev-offer"><span className="sr-only">{offer.label}: </span>{offer.text}</span>}
                  {saved.has(e.id) && <span className="ev-saved">{t("rows.saved")}</span>}
                </span>
                <span className="ev-toggle" aria-hidden="true" />
              </button>
              <div id={`ev-${e.id}`} className="ev-panel" inert={!isOpen} aria-hidden={!isOpen}>
                <div className="ev-panel-in">
                <Link href={`/eventos/${e.slug}`} className="ev-poster" tabIndex={-1} aria-hidden="true"><Poster event={e} /></Link>
                <div className="ev-info">
                  <p className="ev-when">{formatEventDate(e.starts_at, e.ends_at, undefined, locale)}</p>
                  {artists && <p className="ev-artists">{artists}</p>}
                  {offer?.conditions && <p className="ev-cond">{offer.conditions}</p>}
                  <div className="ev-actions">
                    {offer?.url && <a className="btn invite" href={offer.url} {...linkTarget(offer.url, siteUrl())}>{offer.cta}</a>}
                    <Link className="btn ghost" href={`/eventos/${e.slug}`}>{t("common.seeEvent")}</Link>
                    {mapsLink(e) && <a className="btn ghost maps-link" href={mapsLink(e)!} target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"/></svg>{t("common.directions")}</a>}
                  </div>
                </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <div ref={peekRef} className={`peek${peek ? " on" : ""}`} aria-hidden="true">
        {peek?.poster_url && <img src={peek.poster_url} alt="" />}
      </div>
    </>
  );
}
