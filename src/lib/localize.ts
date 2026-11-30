import type { Locale } from "@/i18n/locale";
import type { EventRow } from "./types";

// Textos del evento en el idioma de la web: en inglés usa los campos *_en si están rellenos;
// si faltan, se muestra el texto original en español. Los nombres propios no se traducen.
export function localizeEvent<E extends Partial<EventRow>>(e: E, locale: Locale): E {
  if (locale !== "en") return e;
  return {
    ...e,
    description: e.description_en?.trim() || e.description,
    offer_text: e.offer_text_en?.trim() || e.offer_text,
    offer_conditions: e.offer_conditions_en?.trim() || e.offer_conditions,
    access_conditions: e.access_conditions_en?.trim() || e.access_conditions,
    recommendation: e.recommendation_en?.trim() || e.recommendation,
    menu_title: e.menu_title_en?.trim() || e.menu_title,
    menu_text: e.menu_text_en?.trim() || e.menu_text,
  };
}
