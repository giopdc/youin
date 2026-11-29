"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import type { EventRow } from "@/lib/types";
import { addMonths, byStartDate, dayLabel, monthLabel, monthOf, monthWeeks, shortTitle, WEEKDAYS, WEEKDAYS_LONG, type YearMonth } from "@/lib/calendar";
import { offerOf } from "@/lib/offer";
import { hasEnded } from "@/lib/time";
import { EventCard } from "./EventCard";

// Portada: calendario mensual (hora de Madrid, lunes a domingo) y, debajo, el listado.
// Sin día elegido, el listado son los próximos eventos; al elegir un día, las fiestas de esa noche.

type Props = { events: EventRow[]; today: string; initialDay?: string | null; saved?: string[]; children?: React.ReactNode };

// children: lo que va entre el calendario y el listado (el acceso al grupo de WhatsApp).
export function EventCalendar({ events, today, initialDay = null, saved = [], children }: Props) {
  const [month, setMonth] = useState<YearMonth>(monthOf(initialDay ?? today));
  const [day, setDay] = useState<string | null>(initialDay);
  const listRef = useRef<HTMLElement>(null);
  const userPicked = useRef(false);
  const savedSet = useMemo(() => new Set(saved), [saved]);
  const byDay = useMemo(() => byStartDate(events), [events]);
  const upcoming = useMemo(() => events.filter((e) => e.starts_at && !hasEnded(e)), [events]);
  const weeks = monthWeeks(month);

  // Tras elegir un día en el móvil, acerca el listado si queda fuera de la pantalla.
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

  function pick(key: string) {
    userPicked.current = true;
    select(day === key ? null : key);
    setMonth(monthOf(key));
  }

  const dayEvents = day ? byDay.get(day) ?? [] : [];
  const list = day ? dayEvents : upcoming;

  return (
    <>
      <section className="cal" aria-labelledby="cal-title">
        <h1 id="cal-title" className="cal-title">Calendario de eventos</h1>
        <div className="cal-bar">
          <button type="button" className="cal-nav" onClick={() => setMonth((m) => addMonths(m, -1))} aria-label="Mes anterior">‹</button>
          <h2 className="cal-month" aria-live="polite">{monthLabel(month)}</h2>
          <button type="button" className="cal-nav" onClick={() => setMonth((m) => addMonths(m, 1))} aria-label="Mes siguiente">›</button>
          <button type="button" className="btn sm cal-today" onClick={() => { setMonth(monthOf(today)); select(null); }}>Hoy</button>
        </div>
        <table className="cal-grid">
          <thead>
            <tr>{WEEKDAYS.map((d, i) => <th key={d} scope="col" abbr={WEEKDAYS_LONG[i]}>{d}</th>)}</tr>
          </thead>
          <tbody>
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
        <p className="cal-legend small">
          <span><i className="key offer" aria-hidden="true" /> Fiesta con oferta</span>
          <span><i className="key plain" aria-hidden="true" /> Fiesta</span>
          <span><i className="key today" aria-hidden="true" /> Hoy</span>
        </p>
      </section>

      {children}

      <section className="cal-list" ref={listRef} aria-labelledby="cal-list-title" style={{ scrollMarginTop: 12 }}>
        <div className="cal-list-head">
          <h2 id="cal-list-title" className="section-title">{day ? dayLabel(day) : "Próximos eventos"}</h2>
          {day && <button type="button" className="btn sm" onClick={() => select(null)}>Ver todos los próximos eventos</button>}
        </div>
        {list.length > 0 ? (
          <div className="grid">
            {list.map((e) => <EventCard key={e.id} event={e} saved={savedSet.has(e.id)} />)}
          </div>
        ) : (
          <p className="muted cal-empty">{day ? "No hay fiestas este día." : "Pronto anunciaremos los próximos eventos."}</p>
        )}
      </section>
    </>
  );
}
