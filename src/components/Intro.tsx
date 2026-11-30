"use client";
import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/client";

// Entrada a la web: logo, ondas de la casa (surcos de vinilo) y el lema.
// Una vez por visita; se salta tocando, con «Entrar» o con Esc. Sin animación si se pide reducir movimiento.
// El script de page.tsx marca <html> antes de pintar para que no haya parpadeo.
const KEY = "youin-intro";

export function Intro() {
  const { t } = useI18n();
  const [phase, setPhase] = useState<"play" | "leave" | "done">("play");

  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("intro-play")) { setPhase("done"); return; }
    try { sessionStorage.setItem(KEY, "1"); } catch { /* sin almacenamiento: se verá en cada carga */ }
    const t1 = setTimeout(() => setPhase("leave"), 2100);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" || e.key === "Enter") setPhase("leave"); };
    window.addEventListener("keydown", onKey);
    return () => { clearTimeout(t1); window.removeEventListener("keydown", onKey); };
  }, []);

  useEffect(() => {
    if (phase !== "leave") return;
    document.documentElement.classList.remove("intro-hold");
    const t = setTimeout(() => setPhase("done"), 650);
    return () => clearTimeout(t);
  }, [phase]);

  useEffect(() => {
    if (phase === "done") document.documentElement.classList.remove("intro-play", "intro-hold");
  }, [phase]);

  if (phase === "done") return null;
  return (
    <div className={`intro${phase === "leave" ? " leave" : ""}`} onClick={() => setPhase("leave")}>
      <div className="intro-stage" aria-hidden="true">
        <span className="intro-ring r1" /><span className="intro-ring r2" /><span className="intro-ring r3" /><span className="intro-ring r4" />
        <img className="intro-logo" src="/brand/you-in-logo.jpg" alt="" width={640} height={640} />
      </div>
      <p className="intro-lema" aria-hidden="true">{t("home.title")}</p>
      <button type="button" className="intro-skip" onClick={(e) => { e.stopPropagation(); setPhase("leave"); }}>{t("intro.enter")}</button>
    </div>
  );
}

// Se ejecuta antes de pintar: decide si la entrada se ve en esta visita.
export const INTRO_BOOT = `try{var h=document.documentElement;if(!sessionStorage.getItem("${KEY}")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){h.classList.add("intro-play","intro-hold")}}catch(e){}`;
