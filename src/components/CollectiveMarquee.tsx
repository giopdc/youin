import { COLLECTIVES, type Collective } from "@/config/collectives";
import { getI18n } from "@/i18n/server";

// Franja de logos de colectivos, lo primero de la portada: solo logos redondos que se deslizan
// en bucle, sin texto debajo. Cada logo abre el Instagram del colectivo. La segunda copia solo
// sirve para que el giro no tenga corte (oculta a lectores de pantalla y fuera del tabulador).
// Se para al pasar el ratón o al enfocar; con «reducir movimiento» queda quieta.
function Item({ c, hidden }: { c: Collective; hidden?: boolean }) {
  return (
    <li className="cm-item" aria-hidden={hidden || undefined}>
      <a href={`https://instagram.com/${c.instagram}`} target="_blank" rel="noopener noreferrer"
        tabIndex={hidden ? -1 : undefined} aria-label={`${c.name} (@${c.instagram})`} title={`${c.name} · @${c.instagram}`}>
        <img src={`/collectives/${c.slug}.jpg`} alt="" width={88} height={88} />
      </a>
    </li>
  );
}

export async function CollectiveMarquee() {
  const { t } = await getI18n();
  if (!COLLECTIVES.length) return null;
  return (
    <section className="cm" aria-label={t("home.scene")}>
      <div className="cm-viewport">
        <ul className="cm-track">
          {COLLECTIVES.map((c) => <Item key={c.slug} c={c} />)}
          {COLLECTIVES.map((c) => <Item key={`${c.slug}-2`} c={c} hidden />)}
          {COLLECTIVES.map((c) => <Item key={`${c.slug}-3`} c={c} hidden />)}
          {COLLECTIVES.map((c) => <Item key={`${c.slug}-4`} c={c} hidden />)}
        </ul>
      </div>
    </section>
  );
}
