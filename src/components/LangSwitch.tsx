"use client";
import { usePathname, useSearchParams } from "next/navigation";
import { useI18n } from "@/i18n/client";

// ES / EN: cambia el idioma y vuelve a la misma página.
export function LangSwitch() {
  const { locale, t } = useI18n();
  const path = usePathname() ?? "/";
  const qs = useSearchParams()?.toString();
  const next = `${path}${qs ? `?${qs}` : ""}`;
  const other = locale === "es" ? "en" : "es";
  return (
    <a className="lang-switch" href={`/idioma?l=${other}&next=${encodeURIComponent(next)}`} hrefLang={other} lang={other} aria-label={t("lang.switchLabel")}>
      <span aria-hidden="true">{other.toUpperCase()}</span>
    </a>
  );
}
