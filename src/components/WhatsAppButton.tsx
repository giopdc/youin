"use client";
import { whatsappGroupUrl } from "@/config/site";
import { useI18n } from "@/i18n/client";

// Botón verde del grupo de WhatsApp, con un bocadillo de chat.
export function WhatsAppButton({ className = "" }: { className?: string }) {
  const { t } = useI18n();
  const url = whatsappGroupUrl();
  if (!url) return null;
  return (
    <a className={`btn wa-btn ${className}`.trim()} href={url} target="_blank" rel="noopener noreferrer">
      <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M12 3C6.9 3 3 6.6 3 11.2c0 2.4 1.1 4.6 2.9 6.1L5 21l4.1-2c.9.2 1.9.4 2.9.4 5.1 0 9-3.6 9-8.2S17.1 3 12 3Zm-4 9.4a1.2 1.2 0 1 1 0-2.4 1.2 1.2 0 0 1 0 2.4Zm4 0a1.2 1.2 0 1 1 0-2.4 1.2 1.2 0 0 1 0 2.4Zm4 0a1.2 1.2 0 1 1 0-2.4 1.2 1.2 0 0 1 0 2.4Z"/></svg>
      {t("group.join")}
    </a>
  );
}

