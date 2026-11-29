"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { EventRow } from "@/lib/types";
import { addMonths, byStartDate, dayLabel, monthLabel, monthOf, monthWeeks, shortTitle, startDateKey, WEEKDAYS, WEEKDAYS_LONG, type YearMonth } from "@/lib/calendar";
import { offerOf } from "@/lib/offer";
import { dateBadge, formatEventDate, hasEnded } from "@/lib/time";
import { EventCard } from "./EventCard";
import { Countdown } from "./Countdown";
import { Poster } from "./Poster";

// Portada: calendario mensual (hora de Madrid, lunes a domingo), la próxima fiesta con
// oferta y, debajo, el listado. Sin día elegido, el listado son los próximos eventos;
// al elegir un día, las fiestas de esa noche.

type Props = { events: EventRow[]; today: string; initialDay?: string | null; saved?: string[]; children?: React.ReactNode };

// children: lo que va entre la fiesta destacada y el listado (el acceso al grupo de WhatsApp).
export function EventCalendar({ events, today, initialDay = null, saved = [], children }: Props) {
  const [month, setMonth] = useState<YearMonth>(monthOf(initialDay ?? today));
  const [slide, setSlide] = useState<"next" | "prev" | null>(null);
  const [day, setDay] = useState<string | null>(initialDay);
  const listRef = useRef<HTMLElement>(null);
  const userPicked = useRef(false);
  const touchX = useRef<number | null>(null);
  const savedSet = useMemo(() => new Set(saved), [saved]);
  const byDay = useMemo(() => byStartDate(events), [events]);
  const upcoming = useMemo(() => events.filter((e) => e.starts_at && !hasEnded(e)), [events]);
  const withOffer = useMemo(() => upcoming.filter((e) => offerOf(e)), [upcoming]);
  const spotlight = withOffer[0] ?? null;
  const weeks = monthWeeks(month);

  // Tras elegir un día, acerca el listado si queda fuera de la pantalla.
  useEffect(() => {
    if (!userPicked.current) return;
    userPicked.current = false;
    const el = listRef.current;
    if (el && el.getBoundingClientRect().top > window.innerHeight - 120) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }
  }, [day]);

  // La fecha elegida queda en la dirección (?dia=…) para poder volver a ella desde una ficha.
  function select(next: string | null) {
    setDay(next);
    const url = new URL(window.location.href);
    if (next) url.searchParams.set("dia", next);
    else url.searchParams.delete("dia");
    if (url.href !== window.location.href) window.history.replaceState(null, "", url);
  }

  function go(n: number) {
    setSlide(n > 0 ? "next" : "prev");
    setMonth((m) => addMonths(m, n));
  }

  function pick(key: string, toggle = true) {
    userPicked.current = true;
    select(toggle && day === key ? null : key);
    setMonth(monthOf(key));
  }

  // Deslizar el calendario con el dedo cambia de mes.
  const onTouchStart = (e: React.TouchEvent) => { touchX.current = e.touches[0].clientX; };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 60) go(dx < 0 ? 1 : -1);
  };

  const list = day ? byDay.get(day) ?? [] : upcoming;
  const spotOffer = spotlight ? offerOf(spotlight) : null;

  return (
    <>
      <section className="cal" aria-labelledby="cal-title">
        <h1 id="cal-title" className="cal-title">Calendario de eventos</h1>
        <p className="cal-lede">Fiestas house en Valencia. Las que brillan en naranja tienen oferta para la comunidad.</p>

        <div className="cal-bar">
          <button type="button" className="cal-nav" onClick={() => go(-1)} aria-label="Mes anterior">‹</button>
          <h2 className="cal-month" aria-live="polite">{monthLabel(month)}</h2>
          <button type="button" className="cal-nav" onClick={() => go(1)} aria-label="Mes siguiente">›</button>
          <button type="button" className="cal-today" onClick={() => { setSlide(null); setMonth(monthOf(today)); select(null); }}>Hoy</button>
        </div>

        <table className="cal-grid" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          <thead>
            <tr>{WEEKDAYS.map((d, i) => <th key={d} scope="col" abbr={WEEKDAYS_LONG[i]}>{d}</th>)}</tr>
          </thead>
          <tbody key={`${month.year}-${month.month}`} className={slide ? `slide-${slide}` : undefined}>
            {weeks.map((w) => (
              <tr key={w[0].key}>
                {w.map((c) => {
                  const evs = byDay.get(c.key) ?? [];
                  const offers = evs.filter((e) => offerOf(e)).length;
                  const cls = ["cal-day", c.inMonth ? "" : "out", c.key === today ? "today" : "", c.key === day ? "selected" : "", evs.length ? "has-events" : "", offers ? "has-offer" : ""]
                    .filter(Boolean).join(" ");
                  const label = `${dayLabel(c.key)}${c.key === today ? " (hoy)" : ""}${evs.length ? `: ${evs.length} ${evs.length === 1 ? "fiesta" : "fiestas"}${offers ? `, ${offers} con oferta` : ""}` : ""}`;
                  return (
                    <td key={c.key}>
                      <button type="button" className={cls} onClick={() => pick(c.key)} aria-pressed={c.key === day} aria-label={label}>
                        <span className="cal-num" aria-hidden="true">{c.day}</span>
                        {evs.length > 0 && (
                          <>
                            <span className="cal-count" aria-hidden="true">{evs.length}</span>
                            <span className="cal-names" aria-hidden="true">
                              {evs.slice(0, 2).map((e) => (
                                <span key={e.id} className={offerOf(e) ? "cal-name offer" : "cal-name"}>{shortTitle(e.title)}</span>
                              ))}
                              {evs.length > 2 && <span className="cal-more">+{evs.length - 2} más</span>}
                            </span>
                          </>
                        )}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="cal-legend">
          <span><i className="key offer" aria-hidden="true" /> Con oferta</span>
          <span><i className="key plain" aria-hidden="true" /> Fiesta</span>
          <span><i className="key today" aria-hidden="true" /> Hoy</span>
          <span className="cal-hint">Desliza para cambiar de mes</span>
        </p>

        {withOffer.length > 0 && (
          <div className="offer-strip" aria-labelledby="offer-strip-title">
            <h2 id="offer-strip-title" className="offer-strip-title">Próximas con oferta</h2>
            <ul>
              {withOffer.map((e) => {
                const b = dateBadge(e.starts_at);
                const key = startDateKey(e.starts_at)!;
                return (
                  <li key={e.id}>
                    <button type="button" className={`offer-chip${key === day ? " on" : ""}`} onClick={() => pick(key, false)}>
                      {b && <span className="offer-chip-date"><b>{b.day}</b>{b.month}</span>}
                      <span className="offer-chip-body">
                        <span className="offer-chip-title">{shortTitle(e.title)}</span>
                        <span className="offer-chip-text">{offerOf(e)!.text}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </section>

      {spotlight && spotOffer && (
        <section className="spot" aria-labelledby="spot-title">
          <Link href={`/eventos/${spotlight.slug}`} className="spot-media" tabIndex={-1} aria-hidden="true">
            <Poster event={spotlight} />
          </Link>
          <div className="spot-body">
            <p className="spot-kind">{spotOffer.label} para la comunidad</p>
            <h2 id="spot-title" className="spot-offer">{spotOffer.text}</h2>
            <p className="spot-title"><Link href={`/eventos/${spotlight.slug}`}>{spotlight.title}</Link></p>
            <p className="spot-when">{formatEventDate(spotlight.starts_at, spotlight.ends_at)}{spotlight.venue ? `, ${spotlight.venue}` : ""}</p>
            {spotlight.starts_at && <Countdown to={spotlight.starts_at} label="Empieza en" />}
            <div className="spot-actions">
              {spotOffer.url && <a className="btn invite big" href={spotOffer.url} target="_blank" rel="noopener noreferrer">{spotOffer.cta}</a>}
              <Link className="btn ghost" href={`/eventos/${spotlight.slug}`}>Ver la fiesta</Link>
            </div>
          </div>
        </section>
      )}

      {children}

      <section className="cal-list" ref={listRef} aria-labelledby="cal-list-title" style={{ scrollMarginTop: 12 }}>
        <div className="cal-list-head">
          <h2 id="cal-list-title" className="section-title">{day ? dayLabel(day) : "Próximos eventos"}</h2>
          {day && <button type="button" className="btn sm ghost" onClick={() => select(null)}>Ver todos los próximos eventos</button>}
        </div>
        <div key={day ?? "todos"} className="cal-list-body">
          {list.length > 0 ? (
            <div className="grid">
              {list.map((e) => <EventCard key={e.id} event={e} saved={savedSet.has(e.id)} />)}
            </div>
          ) : (
            <p className="cal-empty">{day ? "No hay fiestas este día." : "Pronto anunciaremos los próximos eventos."}</p>
          )}
        </div>
      </section>
    </>
  );
}
