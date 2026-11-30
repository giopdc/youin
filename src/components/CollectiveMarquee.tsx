import { COLLECTIVES, type Collective } from "@/config/collectives";
import Link from "next/link";
import { getI18n } from "@/i18n/server";

// Franja de colaboradores, arriba de la portada: banda clara a todo el ancho que se desliza en bucle.
// Cada colectivo: logo de su Instagram, su @ y debajo su nombre; abre su perfil.
// Las copias extra solo sirven para que el giro no tenga corte (ocultas a lectores de pantalla
// y fuera del tabulador). Se para al pasar el ratón o al enfocar; con «reducir movimiento», quieta.
function Item({ c, hidden }: { c: Collective; hidden?: boolean }) {
  return (
    <li className="cm-item" aria-hidden={hidden || undefined}>
      <a href={`https://instagram.com/${c.instagram}`} target="_blank" rel="noopener noreferrer" tabIndex={hidden ? -1 : undefined}>
        <img src={`/collectives/${c.slug}.jpg`} alt="" width={44} height={44} />
        <span className="cm-text">
          <span className="cm-ig">@{c.instagram}</span>
          <span className="cm-name">{c.name}</span>
        </span>
      </a>
    </li>
  );
}

export async function CollectiveMarquee() {
  const { t } = await getI18n();
  if (!COLLECTIVES.length) return null;
  return (
    <section className="cm" aria-labelledby="cm-title">
      <p id="cm-title" className="cm-bar">{t("home.scene")}</p>
      <div className="cm-viewport">
        <ul className="cm-track">
          {[0, 1, 2, 3].map((n) => COLLECTIVES.map((c) => <Item key={`${c.slug}-${n}`} c={c} hidden={n > 0} />))}
        </ul>
      </div>
      <p className="cm-ask">{t("home.joinAsk")} <Link href="/colectivos#solicitud">{t("home.joinCta")}</Link></p>
    </section>
  );
}
