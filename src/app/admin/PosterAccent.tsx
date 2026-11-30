"use client";
import { useEffect, useRef, useState } from "react";
import { dominantAccent } from "@/lib/poster-color";

// Color del cartel automático: al subir o pegar el cartel, se calcula su color principal.
// Se puede corregir a mano; si el cartel no tiene un color vivo, se usa el naranja de You In.
export function PosterAccent({ initial, posterUrl }: { initial: string | null; posterUrl: string | null }) {
  const ref = useRef<HTMLDivElement>(null);
  const [color, setColor] = useState<string | null>(initial);
  const [status, setStatus] = useState<string>(initial ? "Color guardado" : "");

  async function fromSrc(src: string, revoke = false) {
    setStatus("Calculando el color del cartel…");
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = 64; c.height = 64;
      const ctx = c.getContext("2d", { willReadFrequently: true })!;
      ctx.drawImage(img, 0, 0, 64, 64);
      try {
        const hex = dominantAccent(ctx.getImageData(0, 0, 64, 64).data);
        setColor(hex);
        setStatus(hex ? "Calculado del cartel" : "El cartel no tiene un color vivo: se usará el naranja de You In");
      } catch { setStatus("No se ha podido leer el cartel"); }
      if (revoke) URL.revokeObjectURL(src);
    };
    img.onerror = () => setStatus("No se ha podido leer el cartel");
    img.src = src;
  }
  const proxied = (u: string) => `/admin/poster-proxy?u=${encodeURIComponent(u)}`;

  useEffect(() => {
    const form = ref.current?.closest("form");
    if (!form) return;
    const file = form.querySelector<HTMLInputElement>('input[name="poster_file"]');
    const url = form.querySelector<HTMLInputElement>('input[name="poster_url"]');
    const onFile = () => { const f = file?.files?.[0]; if (f) fromSrc(URL.createObjectURL(f), true); };
    const onUrl = () => { const v = url?.value.trim(); if (v && /^https:\/\//i.test(v)) fromSrc(proxied(v)); };
    file?.addEventListener("change", onFile);
    url?.addEventListener("change", onUrl);
    if (!initial && posterUrl) fromSrc(proxied(posterUrl)); // evento con cartel pero sin color: se calcula al abrirlo
    return () => { file?.removeEventListener("change", onFile); url?.removeEventListener("change", onUrl); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={ref} className="row tight" style={{ alignItems: "center" }}>
      <input type="hidden" name="accent_color" value={color ?? ""} />
      <input type="color" aria-label="Corregir el color a mano" value={color ?? "#e55d0b"} onChange={(e) => { setColor(e.target.value); setStatus("Elegido a mano"); }} style={{ width: 64, height: 44, padding: 2 }} />
      <span className="small muted">{status || "Sube o pega el cartel y el color se calcula solo"}</span>
      {color && <button type="button" className="btn sm" onClick={() => { setColor(null); setStatus("Se usará el naranja de You In"); }}>Usar el naranja</button>}
    </div>
  );
}
