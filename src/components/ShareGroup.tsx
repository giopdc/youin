"use client";
import { useState } from "react";

// Compartir un enlace: menú de compartir del móvil o, si no hay, copiar el enlace.
export function ShareLink({ url, text, label, className = "btn ghost share-group" }: { url: string; text: string; label: string; className?: string }) {
  const [state, setState] = useState<"idle" | "copied" | "shared">("idle");
  async function share() {
    try {
      if (navigator.share) { await navigator.share({ title: "You In", text, url }); setState("shared"); return; }
    } catch (e) {
      if ((e as Error).name === "AbortError") return;
    }
    try { await navigator.clipboard.writeText(url); setState("copied"); } catch { return; }
    setTimeout(() => setState("idle"), 2500);
  }
  return (
    <button type="button" className={className} onClick={share} aria-live="polite">
      {state === "copied" ? "Enlace copiado" : state === "shared" ? "Gracias por compartir" : label}
    </button>
  );
}

export function ShareGroup({ url }: { url: string }) {
  return <ShareLink url={url} label="Compartir el grupo" text="El grupo de You In: fiestas house en Valencia y, según la fiesta, lista o descuento para la comunidad." />;
}
