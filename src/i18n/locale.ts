// Idiomas de la web pública. El panel de administración sigue en español.
export type Locale = "es" | "en";
export const LOCALES: Locale[] = ["es", "en"];
export const LOCALE_COOKIE = "lang";
export const isLocale = (v: unknown): v is Locale => v === "es" || v === "en";

/** Idioma elegido (cookie) o, si no, el del navegador: español si lo prefiere; si no, inglés. */
export function pickLocale(cookie: string | undefined | null, acceptLanguage: string | undefined | null): Locale {
  if (isLocale(cookie)) return cookie;
  const langs = (acceptLanguage ?? "").toLowerCase().split(",").map((p) => p.trim().split(";")[0]).filter(Boolean);
  for (const l of langs) {
    if (l.startsWith("es") || l.startsWith("ca") || l.startsWith("gl") || l.startsWith("eu")) return "es";
    if (l.startsWith("en")) return "en";
    return "en"; // otros idiomas (Erasmus, turistas): inglés
  }
  return "es";
}

export const intlTag = (l: Locale) => (l === "en" ? "en-GB" : "es-ES");
