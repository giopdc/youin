import { getSession } from "@/lib/auth";
import { Flash } from "@/components/Flash";
import { EventCalendar } from "@/components/EventCalendar";
import { WhatsAppJoin } from "@/components/WhatsAppJoin";
import { CollectiveMarquee } from "@/components/CollectiveMarquee";
import { Intro, INTRO_BOOT } from "@/components/Intro";
import { isDateKey, todayKey } from "@/lib/calendar";
import type { EventRow } from "@/lib/types";
import { getI18n } from "@/i18n/server";
import { localizeEvent } from "@/lib/localize";

export const dynamic = "force-dynamic";

export default async function Home({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  const sp = await searchParams;
  const { supabase, user } = await getSession();
  // Todas las fiestas publicadas: el calendario también enseña las pasadas del mes.
  const { data } = await supabase.from("events").select("*").eq("status", "published").order("starts_at", { ascending: true });
  const { locale } = await getI18n();
  const events = ((data ?? []) as EventRow[]).filter((e) => e.starts_at).map((e) => localizeEvent(e, locale));
  let saved: string[] = [];
  if (user) {
    const { data: plans } = await supabase.from("saved_plans").select("event_id").eq("user_id", user.id);
    saved = (plans ?? []).map((p: { event_id: string }) => p.event_id);
  }

  return (
    <div className="wrap wide home">
      <script dangerouslySetInnerHTML={{ __html: INTRO_BOOT }} />
      <Intro />
      <Flash msg={sp.msg} err={sp.err} />
      <EventCalendar events={events} today={todayKey()} initialDay={isDateKey(sp.dia) ? sp.dia : null} saved={saved} scene={<CollectiveMarquee />}>
        <WhatsAppJoin />
      </EventCalendar>
    </div>
  );
}
