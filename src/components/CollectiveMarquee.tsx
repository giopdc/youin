import { COLLECTIVES, type Collective } from "@/config/collectives";
import { getI18n } from "@/i18n/server";

// Cinta de logos de colectivos que gira sola (como los logos de clientes de una web de producto).
// Cada logo lleva su Instagram debajo. La segunda copia solo sirve para que el giro no tenga corte:
// queda oculta a lectores de pantalla y fuera del tabulador. Se para al pasar el ratón o al enfocar,
// y con «reducir movimiento» queda quieta y en varias filas.
function Item({ c, hidden }: { c: Collective; hidden?: boolean }) {
  return (
    <li className="cm-item" aria-hidden={hidden || undefined}>
      <a href={`https://instagram.com/${c.instagram}`} target="_blank" rel="noopener noreferrer" tabIndex={hidden ? -1 : undefined}>
        <img src={`/collectives/${c.slug}.jpg`} alt="" width={96} height={96} loading="lazy" />
        <span className="cm-name">{c.name}</span>
        <span className="cm-ig">@{c.instagram}</span>
      </a>
    </li>
  );
}

export async function CollectiveMarquee() {
  const { t } = await getI18n();
  if (!COLLECTIVES.length) return null;
  return (
    <section className="cm" aria-labelledby="cm-title">
      <h2 id="cm-title" className="cm-title">{t("home.scene")}</h2>
      <div className="cm-viewport">
        <ul className="cm-track">
          {COLLECTIVES.map((c) => <Item key={c.slug} c={c} />)}
          {COLLECTIVES.map((c) => <Item key={`${c.slug}-2`} c={c} hidden />)}
        </ul>
      </div>
    </section>
  );
}
