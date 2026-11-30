"use client";
import { useId, useState } from "react";
import { logInvite } from "@/app/eventos/[slug]/actions";
import { useI18n } from "@/i18n/client";

// Invitar a un amigo comparte la FICHA pública. No es el enlace de promotor (ese cuenta ventas).
export function InviteFriend({
  url, title, defaultText, presets = [], compact = false, eventId, loggedIn = false, sent = 0,
}: {
  url: string; title: string; defaultText: string; presets?: string[]; compact?: boolean; eventId?: string; loggedIn?: boolean; sent?: number;
}) {
  const { t } = useI18n();
  const [open, setOpen] = useState(!compact);
  const [text, setText] = useState(defaultText);
  const [count, setCount] = useState(sent);
  const [status, setStatus] = useState<string | null>(null);
  const id = useId();
  const message = `${text.trim()} ${url}`;

  function track(channel: "whatsapp" | "share" | "copy") {
    setCount((c) => c + 1);
    if (loggedIn && eventId) logInvite(eventId, channel, text.trim()).then((r) => r.count && setCount(r.count)).catch(() => {});
  }
  async function nativeShare() {
    setStatus(null);
    try {
      await navigator.share({ title, text: text.trim(), url });
      track("share");
      setStatus(t("invite.sent"));
    } catch (e) {
      if ((e as Error)?.name !== "AbortError") setStatus(t("invite.shareError"));
    }
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = message;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    track("copy");
    setStatus(t("invite.copied"));
  }

  if (!open) {
    return (
      <button type="button" className="btn invite block" onClick={() => setOpen(true)} aria-expanded={false} aria-controls={id}>
        {t("invite.title")}
      </button>
    );
  }
  const canShare = typeof navigator !== "undefined" && "share" in navigator;
  return (
    <div className="invite-box stack" id={id}>
      {presets.length > 0 && (
        <div>
          <span className="lbl">{t("invite.choose")}</span>
          <div className="chips" role="group" aria-label={t("invite.quick")}>
            {presets.map((p) => (
              <button key={p} type="button" className={`chip${p === text ? " on" : ""}`} aria-pressed={p === text} onClick={() => setText(p)}>{p}</button>
            ))}
          </div>
        </div>
      )}
      <label>
        <span className="lbl">{t("invite.custom")}</span>
        <textarea value={text} onChange={(e) => setText(e.target.value)} rows={3} maxLength={500} />
      </label>
      <div className="small muted">{t("invite.withLink")} <span className="nowrap">{url.replace(/^https?:\/\//, "")}</span></div>
      <div className="row">
        <a className="btn invite" href={`https://wa.me/?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp")}>
          {t("invite.whatsapp")}
        </a>
        {canShare && <button type="button" className="btn" onClick={nativeShare}>{t("invite.more")}</button>}
        <button type="button" className="btn" onClick={copy}>{t("invite.copy")}</button>
      </div>
      {count > 0 && <p className="invite-count" aria-live="polite">{count === 1 ? t("invite.count1") : t("invite.countN", { n: count })}</p>}
      <p className="small muted" aria-live="polite" style={{ margin: 0 }}>
        {status ?? `${t("invite.note")}${loggedIn ? t("invite.noteLogged") : ""}`}
      </p>
    </div>
  );
}
