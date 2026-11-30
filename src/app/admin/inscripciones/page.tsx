import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { DINNER_LABEL, loadRsvps, summary } from "@/lib/rsvps-admin";
import { formatEventDate } from "@/lib/time";

export const dynamic = "force-dynamic";
export const metadata = { title: "Inscripciones" };
const fmt = new Intl.DateTimeFormat("es-ES", { timeZone: "Europe/Madrid", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

export default async function Rsvps({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const { events, event, rows } = await loadRsvps(supabase, sp.evento);
  const s = summary(rows);
  return (
    <div className="wrap wide">
      <nav className="tabs" aria-label="Administración">
        <Link href="/admin">Fiestas</Link>
        <Link href="/admin/inscripciones" aria-current="page">Inscripciones</Link>
        <Link href="/admin/colectivos">Colectivos</Link>
        <Link href="/admin/usuarios">Usuarios</Link>
        <Link href="/admin/promotores">Ventas por perfil</Link>
      </nav>
      <h1>Inscripciones</h1>
      {!event ? (
        <p className="muted">Ningún evento tiene la inscripción activada.</p>
      ) : (
        <>
          {events.length > 1 && (
            <nav className="tabs" aria-label="Evento" style={{ margin: "8px 0 12px" }}>
              {events.map((e) => <Link key={e.id} href={`/admin/inscripciones?evento=${e.slug}`} aria-current={e.id === event.id ? "page" : undefined}>{e.title}</Link>)}
            </nav>
          )}
          <div className="row" style={{ justifyContent: "space-between" }}>
            <p className="muted" style={{ margin: 0 }}><b>{event.title}</b> · {formatEventDate(event.starts_at, null)}</p>
            <a className="btn primary" href={`/admin/inscripciones/csv?evento=${event.slug}`}>Descargar Excel</a>
          </div>
          <div className="kpis" style={{ margin: "16px 0" }}>
            <div className="kpi"><b>{s.people}</b><span>personas en total</span></div>
            <div className="kpi"><b>{s.signups}</b><span>inscripciones</span></div>
            <div className="kpi"><b>{s.dinner}</b><span>quieren cenar después (+{s.maybe} puede)</span></div>
          </div>
          {s.byTime.length > 0 && <p className="small muted">Llegada prevista: {s.byTime.map(([t, n]) => `${t} · ${n}`).join("   ")}</p>}
          {rows.length === 0 ? <p className="muted">Todavía no se ha apuntado nadie.</p> : (
            <table className="review">
              <thead><tr><th>Inscripción</th><th>Nombre</th><th>Móvil</th><th>Correo</th><th>Llegada</th><th>Cena</th><th>Personas</th></tr></thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.email}>
                    <td data-label="Inscripción">{fmt.format(new Date(r.created_at))}</td>
                    <td data-label="Nombre">{r.full_name}</td>
                    <td data-label="Móvil">{r.phone}</td>
                    <td data-label="Correo">{r.email}</td>
                    <td data-label="Llegada">{r.arrival_time}</td>
                    <td data-label="Cena">{DINNER_LABEL[r.dinner]}</td>
                    <td data-label="Personas">{r.party_size}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </>
      )}
    </div>
  );
}
