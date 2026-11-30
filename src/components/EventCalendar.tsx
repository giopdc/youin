"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { EventRow } from "@/lib/types";
import { addMonths, byStartDate, dayLabel, monthLabel, monthOf, monthWeeks, shortTitle, soonLabel, startDateKey, weekendKeys, WEEKDAYS, WEEKDAYS_EN, WEEKDAYS_LONG, WEEKDAYS_LONG_EN, type YearMonth } from "@/lib/calendar";
import { offerOf, linkTarget } from "@/lib/offer";
import { siteUrl } from "@/config/site";
import { formatEventDate, hasEnded } from "@/lib/time";
import { EventRows } from "./EventRows";
import { Countdown } from "./Countdown";
import { Poster } from "./Poster";
import { WhatsAppButton } from "./WhatsAppButton";
import { StickyOffer } from "./StickyOffer";
import { PosterVideo } from "./PosterVideo";
import { useI18n } from "@/i18n/client";

// Portada: calendario mensual (hora de Madrid, lunes a domingo), la próxima fiesta con
// oferta y, debajo, el listado. Sin día elegido, el listado son los próximos eventos;
// al elegir un día, las fiestas de esa noche.

type Props = { events: EventRow[]; today: string; initialDay?: string | null; saved?: string[]; children?: React.ReactNode };

// children: lo que va entre la fiesta destacada y el listado (el acceso al grupo de WhatsApp).
export function EventCalendar({ events, today, initialDay = null, saved = [], children }: Props) {
  // Sin día elegido, el calendario abre en el mes actual si tiene fiestas por delante;
  // si no, en el mes de la próxima fiesta (nunca una cuadrícula vacía).
  const [month, setMonth] = useState<YearMonth>(() => {
    if (initialDay) return monthOf(initialDay);
    const next = events.map((e) => startDateKey(e.starts_at)).filter((k): k is string => !!k && k >= today).sort()[0];
    return monthOf(next && next.slice(0, 7) !== today.slice(0, 7) ? next : today);
  });
  const { locale, t } = useI18n();
  const [slide, setSlide] = useState<"next" | "prev" | null>(null);
  const [day, setDay] = useState<string | null>(initialDay);
  const [filter, setFilter] = useState<"todas" | "oferta" | "finde">("todas");
  const [calPeek, setCalPeek] = useState<EventRow | null>(null);
  const calPeekRef = useRef<HTMLDivElement>(null);
  const filtersRef = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);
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

  // Píldora de los filtros: se desliza hasta el filtro elegido.
  useEffect(() => {
    const measure = () => {
      const box = filtersRef.current;
      const btn = box?.querySelector<HTMLButtonElement>('[aria-pressed="true"]');
      if (box && btn) setPill({ left: btn.offsetLeft, width: btn.offsetWidth });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [filter, day]);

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

  const weekend = useMemo(() => new Set(weekendKeys(today)), [today]);
  const filtered = filter === "oferta" ? withOffer
    : filter === "finde" ? upcoming.filter((e) => weekend.has(startDateKey(e.starts_at) ?? ""))
    : upcoming;
  const list = day ? byDay.get(day) ?? [] : filtered;
  const FILTERS = [["todas", t("home.filterAll")], ["oferta", t("home.filterOffer")], ["finde", t("home.filterWeekend")]] as const;
  const spotOffer = spotlight ? offerOf(spotlight, locale) : null;

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <h1 id="hero-title" className="hero-title">{t("home.title")}</h1>
        <p className="hero-sub">{t("home.sub")}</p>
        {spotlight && spotOffer && (
          <p className="spot-label"><span className="spot-dot" aria-hidden="true" />{t(spotlight.id === upcoming[0]?.id ? "home.nextEvent" : "home.nextOffer")}</p>
        )}
        {spotlight && spotOffer ? (
          <div className="spot">
            <Link href={`/eventos/${spotlight.slug}`} className="spot-media" tabIndex={-1} aria-hidden="true">
              {spotlight.poster_video_url
                ? <PosterVideo src={spotlight.poster_video_url} poster={spotlight.poster_url} title={spotlight.title} sound={false} />
                : <Poster event={spotlight} priority />}
            </Link>
            <div className="spot-body">
              <h2 className="spot-offer">{spotOffer.text}</h2>
              <p className="spot-title"><Link href={`/eventos/${spotlight.slug}`}>{spotlight.title}</Link></p>
              <p className="spot-when">{formatEventDate(spotlight.starts_at, spotlight.ends_at, undefined, locale)}{spotlight.venue ? `, ${spotlight.venue}` : ""}</p>
              {spotlight.starts_at && <Countdown to={spotlight.starts_at} label={soonLabel(spotlight.starts_at, today) ? `${t(soonLabel(spotlight.starts_at, today) === "Esta noche" ? "home.tonight" : "home.tomorrow")}. ${t("home.startsIn")}` : t("home.startsIn")} inline />}
              <div className="spot-actions">
                {spotOffer.url && <a className="btn invite big" href={spotOffer.url} {...linkTarget(spotOffer.url, siteUrl())}>{spotOffer.cta}</a>}
                <WhatsAppButton className="big" />
              </div>
              <Link className="spot-more" href={`/eventos/${spotlight.slug}`}>{t("common.seeEvent")}</Link>
            </div>
          </div>
        ) : (
          <div className="spot-actions"><WhatsAppButton className="big" /></div>
        )}
      </section>

      <section className="cal" aria-labelledby="cal-title">
        <h2 id="cal-title" className="cal-title">{t("home.calendar")}</h2>

        <div className="cal-bar">
          <button type="button" className="cal-nav" onClick={() => go(-1)} aria-label={t("home.prevMonth")}>‹</button>
          <h3 className="cal-month" aria-live="polite">{monthLabel(month, locale)}</h3>
          <button type="button" className="cal-nav" onClick={() => go(1)} aria-label={t("home.nextMonth")}>›</button>
          <button type="button" className="cal-today" onClick={() => { setSlide(null); setMonth(monthOf(today)); select(null); }}>{t("home.today")}</button>
        </div>

        <table className="cal-grid" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}
          onMouseMove={(e) => { const el = calPeekRef.current; if (el) el.style.transform = `translate(${e.clientX + 18}px, ${e.clientY + 18}px)`; }}
          onMouseLeave={() => setCalPeek(null)}>
          <thead>
            <tr>{(locale === "en" ? WEEKDAYS_EN : WEEKDAYS).map((d, i) => <th key={i} scope="col" abbr={(locale === "en" ? WEEKDAYS_LONG_EN : WEEKDAYS_LONG)[i]}>{d}</th>)}</tr>
          </thead>
          <tbody key={`${month.year}-${month.month}`} className={slide ? `slide-${slide}` : undefined}>
            {weeks.map((w) => (
              <tr key={w[0].key}>
                {w.map((c) => {
                  const evs = byDay.get(c.key) ?? [];
                  const offers = evs.filter((e) => offerOf(e)).length;
                  const cls = ["cal-day", c.inMonth ? "" : "out", c.key === today ? "today" : "", c.key === day ? "selected" : "", evs.length ? "has-events" : "", offers ? "has-offer" : ""]
                    .filter(Boolean).join(" ");
                  const label = `${dayLabel(c.key, locale)}${c.key === today ? t("home.dayToday") : ""}${evs.length ? `${evs.length === 1 ? t("home.dayEvents1") : t("home.dayEventsN", { n: evs.length })}${offers ? t("home.dayOffers", { n: offers }) : ""}` : ""}`;
                  return (
                    <td key={c.key}>
                      <button type="button" className={cls} onClick={() => pick(c.key)} aria-pressed={c.key === day} aria-label={label}
                        onMouseEnter={() => setCalPeek(evs.find((e) => e.poster_url) ?? null)}>
                        <span className="cal-num" aria-hidden="true">{c.day}</span>
                        {evs.length > 0 && (
                          <>
                            <span className="cal-count" aria-hidden="true">{evs.length}</span>
                            <span className="cal-names" aria-hidden="true">
                              {evs.slice(0, 2).map((e) => (
                                <span key={e.id} className={offerOf(e) ? "cal-name offer" : "cal-name"}>{shortTitle(e.title)}</span>
                              ))}
                              {evs.length > 2 && <span className="cal-more">{t("home.more", { n: evs.length - 2 })}</span>}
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
          <span><i className="key offer" aria-hidden="true" /> {t("home.legendOffer")}</span>
          <span><i className="key plain" aria-hidden="true" /> {t("home.legendEvent")}</span>
          <span><i className="key today" aria-hidden="true" /> {t("home.legendToday")}</span>
          <span className="cal-hint">{t("home.swipe")}</span>
        </p>

      </section>

      {children}

      <div ref={calPeekRef} className={`cal-peek${calPeek ? " on" : ""}`} aria-hidden="true">
        {calPeek?.poster_url && <img src={calPeek.poster_url} alt="" />}
        {calPeek && <span className="cal-peek-title">{shortTitle(calPeek.title)}</span>}
        {calPeek && offerOf(calPeek, locale) && <span className="cal-peek-offer">{offerOf(calPeek, locale)!.text}</span>}
      </div>

      <section className="cal-list" ref={listRef} aria-labelledby="cal-list-title" style={{ scrollMarginTop: 12 }}>
        <div className="cal-list-head">
          <h2 id="cal-list-title" className="section-title">{day ? dayLabel(day, locale) : t("home.upcoming")}</h2>
          {day ? (
            <button type="button" className="btn sm ghost" onClick={() => select(null)}>{t("home.seeAll")}</button>
          ) : (
            <div className="filters" role="group" aria-label={t("home.filter")} ref={filtersRef}>
              {pill && <span className="filter-pill" aria-hidden="true" style={{ transform: `translateX(${pill.left}px)`, width: pill.width }} />}
              {FILTERS.map(([k, label]) => (
                <button key={k} type="button" className="filter" aria-pressed={filter === k} onClick={() => setFilter(k)}>{label}</button>
              ))}
            </div>
          )}
        </div>
        <div key={`${day ?? "todos"}-${filter}`} className="cal-list-body">
          {list.length > 0 ? (
            <EventRows events={list} saved={savedSet} today={today} />
          ) : (
            <p className="cal-empty">
              {day ? t("home.emptyDay")
                : filter === "finde" ? t("home.emptyWeekend")
                : filter === "oferta" ? t("home.emptyOffer")
                : t("home.emptyAll")}
              {!day && filter !== "todas" && <> <button type="button" className="linkish" onClick={() => setFilter("todas")}>{t("home.seeAllShort")}</button></>}
            </p>
          )}
        </div>
      </section>

      {spotlight && spotOffer?.url && (
        <StickyOffer title={shortTitle(spotlight.title)} offer={spotOffer.text} cta={spotOffer.cta} url={spotOffer.url} watch=".hero .spot-actions" end=".collab-cta" />
      )}

      <aside className="collab-cta" aria-label={t("home.collabAria")}>
        <p><b>{t("home.collabTitle")}</b> {t("home.collabText")}</p>
        <Link className="btn ghost" href="/colectivos">{t("home.collabCta")}</Link>
      </aside>
    </>
  );
}
