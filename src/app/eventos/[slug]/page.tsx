import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getSession } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { EventDetail } from "@/components/EventDetail";
import { Flash } from "@/components/Flash";
import { SubmitButton } from "@/components/SubmitButton";
import { InviteFriend } from "@/components/InviteFriend";
import { AutoSavePlan } from "@/components/AutoSavePlan";
import { WhatsAppJoin } from "@/components/WhatsAppJoin";
import { RsvpForm } from "@/components/RsvpForm";
import { arrivalSlots } from "@/lib/rsvp";
import { accentFor } from "@/lib/accent";
import { getI18n } from "@/i18n/server";
import { localizeEvent } from "@/lib/localize";
import { hasEnded } from "@/lib/time";
import { ticketCta, ticketLink, linkTarget } from "@/lib/offer";
import { invitePresets, inviteText, shareDescription } from "@/lib/event-text";
import { APP_NAME, siteUrl } from "@/config/site";
import type { EventRow, SavedPlan } from "@/lib/types";
import { savePlan } from "./actions";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<Record<string, string>> };

async function loadEvent(slug: string) {
  const supabase = await createClient();
  const { data } = await supabase.from("events").select("*").eq("slug", slug).eq("status", "published").maybeSingle();
  return data as EventRow | null;
}

// Vista previa al compartir la ficha (WhatsApp, Telegram, etc.).
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { locale, t } = await getI18n();
  const raw = await loadEvent(slug);
  if (!raw) return { title: t("event.unavailable") };
  const e = localizeEvent(raw, locale);
  const url = `${siteUrl()}/eventos/${e.slug}`;
  const description = shareDescription(e, locale);
  return {
    title: e.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website", siteName: APP_NAME, locale: locale === "en" ? "en_GB" : "es_ES",
      title: t("event.shareTitle", { title: e.title }), description, url,
      ...(e.poster_url ? { images: [{ url: e.poster_url, alt: e.title }] } : {}),
    },
    twitter: { card: e.poster_url ? "summary_large_image" : "summary", title: t("event.shareTitle", { title: e.title }), description },
  };
}

export default async function EventPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const sp = await searchParams;
  const { supabase, user } = await getSession();
  const { locale, t } = await getI18n();
  const rawEvent = await loadEvent(slug);
  if (!rawEvent) notFound();
  const event = localizeEvent(rawEvent, locale);
  const ended = hasEnded(event);
  const url = `${siteUrl()}/eventos/${slug}`;
  const link = ticketLink(event);

  let plan: SavedPlan | null = null;
  let invites = 0;
  if (user) {
    const [{ data: pl }, { count: ic }] = await Promise.all([
      supabase.from("saved_plans").select("*").eq("event_id", event.id).eq("user_id", user.id).maybeSingle(),
      supabase.from("invite_logs").select("id", { count: "exact", head: true }).eq("event_id", event.id).eq("user_id", user.id),
    ]);
    plan = pl as SavedPlan | null;
    invites = ic ?? 0;
  }
  const signup = (intent?: string) =>
    `/registro?next=${encodeURIComponent(`/eventos/${slug}${intent ? `?plan=${intent}` : ""}`)}`;
  const autoSave = user && !plan && sp.plan === "guardar" && !ended;

  const actions = ended ? (
    <div className="notice warn">{t("event.ended")} <Link href="/">{t("event.seeUpcoming")}</Link>.</div>
  ) : (
    <section className="card plan" id="plan" aria-labelledby="tu-plan">
      <h2 id="tu-plan" className="block-title">{t("event.plan")}</h2>
      {autoSave && <AutoSavePlan slug={slug} />}
      {link && (
        <a className="btn sun block big" href={link} {...linkTarget(link, siteUrl())}>
          {ticketCta(event, locale)}
        </a>
      )}
      {/* Si la oferta lleva a una lista y además hay venta de entradas, ambas opciones. */}
      {event.ticket_url && link !== event.ticket_url && event.offer_type !== "entradas" && (
        <a className="btn block" href={event.ticket_url} target="_blank" rel="noopener noreferrer">{t("common.buyTickets")}</a>
      )}
      <InviteFriend url={url} title={event.title} defaultText={inviteText(event, locale)} presets={invitePresets(event, locale)} compact
        eventId={event.id} loggedIn={Boolean(user)} sent={invites} />
      <div className="row">
        {plan ? (
          <Link className="btn saved-btn" href={`/perfil#e-${slug}`}>{t("event.inPlans")}</Link>
        ) : user ? (
          <form action={savePlan}>
            <input type="hidden" name="slug" value={slug} />
            <SubmitButton className="btn" pendingText={t("common.saving")}>{t("event.savePlan")}</SubmitButton>
          </form>
        ) : (
          <Link className="btn" href={signup("guardar")}>{t("event.savePlan")}</Link>
        )}
        {event.starts_at && <a className="btn" href={`/eventos/${slug}/calendario`}>{t("event.addCalendar")}</a>}
      </div>
      {link && <p className="small muted" style={{ margin: 0 }}>{t("event.pricesNote")}</p>}
    </section>
  );

  // Evento gratuito con inscripción: el formulario va arriba, junto a la oferta.
  const rsvp = event.rsvp_enabled && !ended ? (
    <section className="card rsvp" id="apuntarse" aria-labelledby="h-apuntarse">
      <h2 id="h-apuntarse" className="block-title">{t("event.signUp")}</h2>
      <RsvpForm slug={slug} slots={arrivalSlots(event.starts_at, event.ends_at)} />
    </section>
  ) : null;

  // Color del cartel: la ficha lo usa en títulos, oferta, line-up y botón principal.
  const accent = accentFor(event.accent_color);
  const accentStyle = accent ? ({ "--ev": accent.fg, "--ev-on": accent.on } as React.CSSProperties) : undefined;

  return (
    <div className={`wrap wide${accent ? " ev-accent" : ""}`} style={accentStyle}>
      <Flash msg={sp.msg} err={sp.err} />
      <EventDetail event={event} actions={actions} extra={<WhatsAppJoin />} top={rsvp} />
    </div>
  );
}
