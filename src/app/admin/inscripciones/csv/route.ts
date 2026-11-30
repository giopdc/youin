import { NextResponse, type NextRequest } from "next/server";
import { getSession } from "@/lib/auth";
import { DINNER_LABEL, loadRsvps } from "@/lib/rsvps-admin";

export const dynamic = "force-dynamic";
const cell = (v: unknown) => { const s = String(v ?? ""); const safe = /^[=+\-@]/.test(s) ? `'${s}` : s; return `"${safe.replace(/"/g, '""')}"`; };
const phoneCell = (p: string) => (/^\+\d{8,15}$/.test(p) ? `"=""${p}"""` : cell(p));
const fmt = new Intl.DateTimeFormat("es-ES", { timeZone: "Europe/Madrid", dateStyle: "short", timeStyle: "short" });

export async function GET(req: NextRequest) {
  const { supabase, isAdmin } = await getSession();
  if (!isAdmin) return new NextResponse("Solo administración", { status: 403 });
  const { event, rows } = await loadRsvps(supabase, req.nextUrl.searchParams.get("evento"));
  const header = ["Inscripción", "Evento", "Nombre completo", "Móvil", "Correo", "Hora de llegada", "Cena después", "Personas"].map(cell).join(",");
  const lines = rows.map((r) => [cell(fmt.format(new Date(r.created_at))), cell(event?.title), cell(r.full_name), phoneCell(r.phone), cell(r.email), cell(r.arrival_time), cell(DINNER_LABEL[r.dinner]), cell(r.party_size)].join(","));
  return new NextResponse("﻿" + [header, ...lines].join("\r\n"), {
    headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="inscripciones-${event?.slug ?? "evento"}.csv"`, "Cache-Control": "no-store" },
  });
}
