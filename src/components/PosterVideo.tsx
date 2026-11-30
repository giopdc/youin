"use client";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/i18n/client";

// Vídeo en el lugar del cartel: en silencio, en bucle y en marco 3:4.
// Con «reducir movimiento» no arranca solo (se ve la portada y se puede reproducir).
export function PosterVideo({ src, poster, title, sound = true }: { src: string; poster?: string | null; title: string; sound?: boolean }) {
  const { t } = useI18n();
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [still, setStill] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setStill(true); return; }
    v.play().catch(() => setStill(true));
  }, []);
  function toggle() {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (v.paused) v.play().catch(() => {});
  }
  return (
    <div className="poster-video">
      <video ref={ref} src={src} poster={poster ?? undefined} muted loop playsInline preload="metadata" aria-label={title} controls={still} />
      {sound && !still && (
        <button type="button" className="clip-sound" onClick={toggle}>{muted ? t("hype.unmute") : t("hype.mute")}</button>
      )}
    </div>
  );
}
