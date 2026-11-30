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
  const e = await loadEvent(slug);
  if (!e) return { title: "Fiesta no disponible" };
  const url = `${siteUrl()}/eventos/${e.slug}`;
  const description = shareDescription(e);
  return {
    title: e.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website", siteName: APP_NAME, locale: "es_ES",
      title: `¿Te vienes? ${e.title}`, description, url,
      ...(e.poster_url ? { images: [{ url: e.poster_url, alt: `Cartel de ${e.title}` }] } : {}),
    },
    twitter: { card: e.poster_url ? "summary_large_image" : "summary", title: `¿Te vienes? ${e.title}`, description },
  };
}

export default async function EventPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const sp = await searchParams;
  const { supabase, user } = await getSession();
  const event = await loadEvent(slug);
  if (!event) notFound();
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
    <div className="notice warn">Esta fiesta ya ha terminado. <Link href="/">Mira las próximas</Link>.</div>
  ) : (
    <section className="card plan" id="plan" aria-labelledby="tu-plan">
      <h2 id="tu-plan" className="block-title">Tu plan</h2>
      {autoSave && <AutoSavePlan slug={slug} />}
      {link && (
        <a className="btn sun block big" href={link} {...linkTarget(link, siteUrl())}>
          {ticketCta(event)}
        </a>
      )}
      {/* Si la oferta lleva a una lista y además hay venta de entradas, ambas opciones. */}
      {event.ticket_url && link !== event.ticket_url && (
        <a className="btn block" href={event.ticket_url} target="_blank" rel="noopener noreferrer">Comprar entradas</a>
      )}
      <InviteFriend url={url} title={event.title} defaultText={inviteText(event)} presets={invitePresets(event)} compact
        eventId={event.id} loggedIn={Boolean(user)} sent={invites} />
      <div className="row">
        {plan ? (
          <Link className="btn saved-btn" href={`/perfil#e-${slug}`}>✓ En tus planes</Link>
        ) : user ? (
          <form action={savePlan}>
            <input type="hidden" name="slug" value={slug} />
            <SubmitButton className="btn" pendingText="Guardando…">Guardar plan</SubmitButton>
          </form>
        ) : (
          <Link className="btn" href={signup("guardar")}>Guardar plan</Link>
        )}
        {event.starts_at && <a className="btn" href={`/eventos/${slug}/calendario`}>Añadir al calendario</a>}
      </div>
      {link && <p className="small muted" style={{ margin: 0 }}>Precios y tipos de entrada, en la web de la ticketera.</p>}
    </section>
  );

  // Evento gratuito con inscripción: el formulario va arriba, junto a la oferta.
  const rsvp = event.rsvp_enabled && !ended ? (
    <section className="card rsvp" id="apuntarse" aria-labelledby="h-apuntarse">
      <h2 id="h-apuntarse" className="block-title">Apúntate</h2>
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
