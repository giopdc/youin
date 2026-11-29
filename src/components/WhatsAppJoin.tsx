import { siteUrl, whatsappGroupUrl } from "@/config/site";
import { ShareGroup, ShareLink } from "./ShareGroup";

// Botón verde del grupo de WhatsApp, con un bocadillo de chat.
export function WhatsAppButton({ className = "" }: { className?: string }) {
  const url = whatsappGroupUrl();
  if (!url) return null;
  return (
    <a className={`btn wa-btn ${className}`.trim()} href={url} target="_blank" rel="noopener noreferrer">
      <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M12 3C6.9 3 3 6.6 3 11.2c0 2.4 1.1 4.6 2.9 6.1L5 21l4.1-2c.9.2 1.9.4 2.9.4 5.1 0 9-3.6 9-8.2S17.1 3 12 3Zm-4 9.4a1.2 1.2 0 1 1 0-2.4 1.2 1.2 0 0 1 0 2.4Zm4 0a1.2 1.2 0 1 1 0-2.4 1.2 1.2 0 0 1 0 2.4Zm4 0a1.2 1.2 0 1 1 0-2.4 1.2 1.2 0 0 1 0 2.4Z"/></svg>
      Unirme al grupo de WhatsApp
    </a>
  );
}

// Invitación al grupo de WhatsApp y la rueda de la comunidad: cuanto más se comparte,
// más crece la comunidad, más colectivos quieren estar y mejores ventajas se pueden pedir.
// Sin enlace válido en src/config/site.ts, no se muestra.
const LOOP = [
  "Compartes la web y el grupo",
  "Nuestra comunidad crece",
  "Más colectivos quieren entrar",
  "Nos ayudan con listas y descuentos",
];

export function WhatsAppJoin() {
  const url = whatsappGroupUrl();
  if (!url) return null;
  return (
    <section className="card wa-join" aria-labelledby="wa-title">
      <h2 id="wa-title" className="wa-title">Esta casa la hacemos entre todos</h2>
      <p>Tú también eres parte de esta comunidad. Cada vez que compartes la web o el grupo, la haces un poco más grande. Y cuanto más grande sea, más colectivos querrán entrar en casa y ayudarnos con listas, descuentos y ofertas.</p>
      <ol className="loop" aria-label="Cómo crece la comunidad">
        {LOOP.map((t, i) => <li key={t}><span className="loop-n" aria-hidden="true">{i + 1}</span>{t}</li>)}
      </ol>
      <p className="loop-back" aria-hidden="true">Y vuelta a empezar</p>
      <div className="wa-actions">
        <WhatsAppButton className="block" />
        <ShareGroup url={url} />
        <ShareLink url={siteUrl()} label="Compartir la web" text="You In: los colectivos house de Valencia en un solo calendario. Según la fiesta, con lista o descuento para la comunidad." />
      </div>
      <p className="wa-grow">En el grupo de WhatsApp promocionamos todo antes que en ningún otro sitio. Si quieres enterarte antes que nadie, únete.</p>
    </section>
  );
}
