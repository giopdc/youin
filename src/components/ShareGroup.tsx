"use client";
import { useState } from "react";
import { useI18n } from "@/i18n/client";

// Compartir un enlace: menú de compartir del móvil o, si no hay, copiar el enlace.
export function ShareLink({ url, text, label, className = "btn ghost share-group" }: { url: string; text: string; label: string; className?: string }) {
  const { t } = useI18n();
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
      {state === "copied" ? t("share.copied") : state === "shared" ? t("share.thanks") : label}
    </button>
  );
}

export function ShareGroup({ url }: { url: string }) {
  const { t } = useI18n();
  return <ShareLink url={url} label={t("share.group")} text={t("share.groupText")} />;
}
