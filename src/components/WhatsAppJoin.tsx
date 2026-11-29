import { whatsappGroupUrl } from "@/config/site";

// Invitación al grupo de WhatsApp. Sin enlace válido en src/config/site.ts, no se muestra.
export function WhatsAppJoin() {
  const url = whatsappGroupUrl();
  if (!url) return null;
  return (
    <section className="card wa-join" aria-labelledby="wa-title">
      <h2 id="wa-title" className="block-title">Únete a la comunidad</h2>
      <p className="small">En el grupo de WhatsApp anunciamos las listas y los descuentos de cada fiesta.</p>
      <a className="btn invite block" href={url} target="_blank" rel="noopener noreferrer">Unirme al grupo de WhatsApp</a>
    </section>
  );
}
