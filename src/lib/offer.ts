import type { EventRow } from "@/lib/types";
import { translator } from "@/i18n/messages";
import type { Locale } from "@/i18n/locale";

export type OfferType = NonNullable<EventRow["offer_type"]>;

export const OFFER_TYPES: { value: OfferType; label: string }[] = [
  { value: "lista", label: "Lista" },
  { value: "descuento", label: "Descuento" },
  { value: "entradas", label: "Entradas a precio especial" },
  { value: "promocion", label: "Promoción" },
  { value: "otra", label: "Otra ventaja" },
];

const CTA: Record<OfferType, string> = {
  lista: "Apuntarme a la lista",
  descuento: "Conseguir el descuento",
  entradas: "Comprar entradas",
  promocion: "Ver la promoción",
  otra: "Ver la oferta",
};

export type Offer = {
  type: OfferType;
  label: string;
  /** Texto exacto, tal como se introdujo. */
  text: string;
  conditions: string | null;
  url: string | null;
  cta: string;
};

type OfferFields = Pick<EventRow, "offer_type" | "offer_text" | "offer_conditions" | "offer_url" | "ticket_url">;

/** Enlace de la fiesta en su ticketera (Xceed, Fourvenues…) o de su lista. */
export function ticketLink(e: Pick<EventRow, "offer_url" | "ticket_url">): string | null {
  const url = e.offer_url || e.ticket_url;
  return url && /^https:\/\//i.test(url) ? url : null;
}

const validUrl = (u: string | null | undefined) => (u && /^https:\/\//i.test(u) ? u : null);

/** Nombre de la web a la que lleva el botón: «Fourvenues», «Xceed» o el dominio. */
export function ticketerName(url: string, locale: Locale = "es"): string {
  try {
    const host = new URL(url).hostname.replace(/^www\./, "");
    if (/(^|\.)fourvenues\.com$/.test(host)) return "Fourvenues";
    if (/(^|\.)xceed\.me$/.test(host)) return "Xceed";
    return host;
  } catch {
    return translator(locale)("offer.eventSite");
  }
}

/** Texto del botón que lleva a la ticketera. */
export function ticketCta(e: OfferFields, locale: Locale = "es"): string {
  const o = offerOf(e, locale);
  return o?.url ? o.cta : translator(locale)("common.buyTickets");
}

/**
 * Oferta para la comunidad, o null si no tiene. Solo cuenta lo que se escribe en
 * «Oferta para la comunidad»: las ventajas antiguas de la lista de la app no se muestran.
 */
export function offerOf(e: OfferFields, locale: Locale = "es"): Offer | null {
  const t = translator(locale);
  const text = e.offer_text?.trim();
  if (text) {
    const type = e.offer_type ?? "otra";
    return {
      type,
      label: OFFER_TYPES.some((o) => o.value === type) ? t(`offer.${type}` as "offer.lista") : t("offer.otra"),
      text,
      conditions: e.offer_conditions?.trim() || null,
      // Una lista sin enlace propio (se pide en otra app o en puerta) no lleva botón:
      // «Apuntarme a la lista» no puede mandar a la venta de entradas.
      url: type === "lista" ? validUrl(e.offer_url) : ticketLink(e),
      cta: CTA[type] ? t(`offer.cta.${type}` as "offer.cta.lista") : t("offer.cta.otra"),
    };
  }
  return null;
}

/** Atributos para abrir un enlace: los de fuera (ticketeras) en pestaña nueva; los de la propia web, en la misma. */
export function linkTarget(url: string, site: string): { target?: string; rel?: string } {
  return url.startsWith(site.replace(/\/$/, "") + "/") ? {} : { target: "_blank", rel: "noopener noreferrer" };
}
