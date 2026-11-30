import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { Flash } from "@/components/Flash";
import { SubmitButton } from "@/components/SubmitButton";
import { setRequestStatus } from "./actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "Colectivos" };

type Req = {
  id: string; collective: string; contact_name: string; email: string; phone: string | null; instagram: string | null;
  next_event: string | null; ticket_url: string | null; offer: string | null; message: string | null; status: string; created_at: string;
};
const LABEL: Record<string, string> = { nueva: "Nueva", en_contacto: "En contacto", publicada: "Publicada", descartada: "Descartada" };
const fmt = new Intl.DateTimeFormat("es-ES", { timeZone: "Europe/Madrid", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

export default async function CollectiveRequests({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("collective_requests").select("*").order("created_at", { ascending: false });
  const all = (data ?? []) as Req[];
  const filter = LABEL[sp.estado ?? ""] ? sp.estado : null;
  const rows = filter ? all.filter((r) => r.status === filter) : all;
  const count = (s: string) => all.filter((r) => r.status === s).length;

  return (
    <div className="wrap wide">
      <Flash msg={sp.msg} err={sp.err} />
      <nav className="tabs" aria-label="Administración">
        <Link href="/admin">Fiestas</Link>
        <Link href="/admin/inscripciones">Inscripciones</Link>
        <Link href="/admin/colectivos" aria-current="page">Colectivos{count("nueva") ? ` (${count("nueva")})` : ""}</Link>
        <Link href="/admin/usuarios">Usuarios</Link>
        <Link href="/admin/promotores">Ventas por perfil</Link>
      </nav>
      <h1>Colectivos</h1>
      <p className="muted small">Solicitudes enviadas desde la página «Para colectivos». Cuando cierres los datos, crea la fiesta en «Fiestas» y marca la solicitud como publicada.</p>
      <nav className="tabs" aria-label="Filtrar por estado" style={{ margin: "12px 0" }}>
        <Link href="/admin/colectivos" aria-current={filter ? undefined : "page"}>Todas ({all.length})</Link>
        {Object.keys(LABEL).map((s) => (
          <Link key={s} href={`/admin/colectivos?estado=${s}`} aria-current={filter === s ? "page" : undefined}>{LABEL[s]} ({count(s)})</Link>
        ))}
      </nav>
      {rows.length === 0 ? (
        <p className="muted">{all.length ? "No hay solicitudes con ese estado." : "Todavía no ha llegado ninguna solicitud. Comparte la página /colectivos con los colectivos."}</p>
      ) : (
        <div className="stack">
          {rows.map((r) => (
            <article key={r.id} className="card stack" style={{ gap: 8 }}>
              <div className="row" style={{ justifyContent: "space-between" }}>
                <h2 style={{ margin: 0, fontSize: "1.2rem" }}>{r.collective}</h2>
                <span className="badge">{LABEL[r.status]}</span>
              </div>
              <p className="small muted" style={{ margin: 0 }}>{fmt.format(new Date(r.created_at))} · {r.contact_name}</p>
              <dl className="facts">
                <dt>Correo</dt><dd>{r.email}</dd>
                {r.phone && <><dt>Teléfono</dt><dd>{r.phone}</dd></>}
                {r.instagram && <><dt>Instagram</dt><dd><a href={`https://instagram.com/${r.instagram.slice(1)}`} target="_blank" rel="noopener noreferrer">{r.instagram}</a></dd></>}
                {r.next_event && <><dt>Próxima fiesta</dt><dd>{r.next_event}</dd></>}
                {r.offer && <><dt>Ventaja</dt><dd>{r.offer}</dd></>}
                {r.ticket_url && <><dt>Ticketera</dt><dd><a href={r.ticket_url} target="_blank" rel="noopener noreferrer">{r.ticket_url}</a></dd></>}
              </dl>
              {r.message && <p className="pre small" style={{ margin: 0 }}>{r.message}</p>}
              <form action={setRequestStatus} className="row">
                <input type="hidden" name="id" value={r.id} />
                {Object.keys(LABEL).filter((s) => s !== r.status).map((s) => (
                  <SubmitButton key={s} className="btn sm" name="status" value={s} pendingText="Guardando…">Marcar como {LABEL[s].toLowerCase()}</SubmitButton>
                ))}
              </form>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
