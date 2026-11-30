import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { joinedAt, loadUsers } from "@/lib/users";
import { MUSIC_STYLES } from "@/lib/profile";

export const dynamic = "force-dynamic";
export const metadata = { title: "Usuarios" };

export default async function Users({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const all = await loadUsers(supabase);
  const q = (sp.q ?? "").trim().toLowerCase();
  const style = MUSIC_STYLES.find((s) => s === sp.estilo) ?? null;
  const rows = all.filter((u) =>
    (!q || `${u.full_name} ${u.username ?? ""} ${u.email ?? ""} ${u.phone ?? ""}`.toLowerCase().includes(q)) &&
    (!style || u.favorite_styles.includes(style)));
  const count = (s: string) => all.filter((u) => u.favorite_styles.includes(s)).length;

  return (
    <div className="wrap wide">
      <nav className="tabs" aria-label="Administración">
        <Link href="/admin">Fiestas</Link>
        <Link href="/admin/inscripciones">Inscripciones</Link>
        <Link href="/admin/colectivos">Colectivos</Link>
        <Link href="/admin/usuarios" aria-current="page">Usuarios</Link>
        <Link href="/admin/promotores">Ventas por perfil</Link>
      </nav>
      <div className="row" style={{ justifyContent: "space-between" }}>
        <h1 style={{ margin: 0 }}>Usuarios</h1>
        <a className="btn primary" href="/admin/usuarios/csv">Descargar Excel</a>
      </div>
      <p className="muted small">{all.length} {all.length === 1 ? "persona registrada" : "personas registradas"}. El Excel incluye todas, con los datos del registro.</p>

      <form className="row" method="get" style={{ margin: "12px 0" }}>
        <label style={{ flex: 1, minWidth: 200 }}><span className="lbl">Buscar</span>
          <input type="search" name="q" defaultValue={sp.q} placeholder="Nombre, usuario, correo o teléfono" />
        </label>
        <label><span className="lbl">Estilo</span>
          <select name="estilo" defaultValue={style ?? ""}>
            <option value="">Todos</option>
            {MUSIC_STYLES.map((s) => <option key={s} value={s}>{s} ({count(s)})</option>)}
          </select>
        </label>
        <button className="btn" type="submit" style={{ alignSelf: "flex-end" }}>Filtrar</button>
      </form>

      {rows.length === 0 ? (
        <p className="muted">{all.length ? "Nadie coincide con ese filtro." : "Todavía no hay usuarios registrados."}</p>
      ) : (
        <table className="review">
          <thead><tr><th>Alta</th><th>Nombre completo</th><th>Usuario</th><th>Correo</th><th>Teléfono</th><th>Estilos favoritos</th></tr></thead>
          <tbody>
            {rows.map((u, i) => (
              <tr key={`${u.email}-${i}`}>
                <td data-label="Alta">{joinedAt(u.created_at)}</td>
                <td data-label="Nombre">{u.full_name}</td>
                <td data-label="Usuario">{u.username ? `@${u.username}` : "—"}</td>
                <td data-label="Correo">{u.email ? <a href={`mailto:${u.email}`}>{u.email}</a> : "—"}</td>
                <td data-label="Teléfono">{u.phone ? <a href={`tel:${u.phone}`}>{u.phone}</a> : "—"}</td>
                <td data-label="Estilos">{u.favorite_styles.length ? u.favorite_styles.join(", ") : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
