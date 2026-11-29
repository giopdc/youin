"use client";
import { useState } from "react";

// Compartir el enlace del grupo: menú de compartir del móvil o, si no hay, copiar el enlace.
export function ShareGroup({ url }: { url: string }) {
  const [copied, setCopied] = useState(false);
  async function share() {
    const data = { title: "You In", text: "El grupo de You In: fiestas house en Valencia y, según la fiesta, lista o descuento para la comunidad.", url };
    try {
      if (navigator.share) { await navigator.share(data); return; }
    } catch (e) {
      if ((e as Error).name === "AbortError") return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch { /* sin portapapeles: el enlace queda a la vista en el botón del grupo */ }
  }
  return (
    <button type="button" className="btn ghost share-group" onClick={share} aria-live="polite">
      {copied ? "Enlace copiado" : "Compartir el grupo"}
    </button>
  );
}
