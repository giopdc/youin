import { whatsappGroupUrl } from "@/config/site";

// Invitación al grupo de WhatsApp. Sin enlace válido en src/config/site.ts, no se muestra.
export function WhatsAppJoin() {
  const url = whatsappGroupUrl();
  if (!url) return null;
  return (
    <section className="card wa-join" aria-labelledby="wa-title">
      <h2 id="wa-title" className="wa-title">Entra en el grupo</h2>
      <p>Cada lista gratis y cada descuento los anunciamos primero en el grupo de WhatsApp. Si estás dentro, no te los pierdes.</p>
      <a className="btn invite block" href={url} target="_blank" rel="noopener noreferrer">Unirme al grupo de WhatsApp</a>
    </section>
  );
}
