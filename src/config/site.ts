// Único sitio donde se define el nombre de la comunidad.
// Puedes cambiarlo aquí o con la variable NEXT_PUBLIC_APP_NAME.
export const APP_NAME = process.env.NEXT_PUBLIC_APP_NAME?.trim() || "You In";

export const APP_TAGLINE = "Los colectivos house de Valencia en un solo calendario. Según la fiesta, con lista o descuento para la comunidad.";

export const TIME_ZONE = "Europe/Madrid";

export function siteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");
}

// Enlace de invitación al grupo de WhatsApp de la comunidad (donde se anuncian listas y descuentos).
// Pégalo entre las comillas, por ejemplo: "https://chat.whatsapp.com/AbCdEf123456".
// Mientras esté vacío o no sea un enlace de grupo válido, el botón no se muestra.
export const WHATSAPP_GROUP_URL = "https://chat.whatsapp.com/ByWnquCiJxPC4Aorcvg28e";

/** Enlace del grupo si es válido (https://chat.whatsapp.com/…), sin parámetros como «?mode=…»; o null. */
export function whatsappGroupUrl(raw: string = WHATSAPP_GROUP_URL): string | null {
  const m = /^https:\/\/chat\.whatsapp\.com\/([A-Za-z0-9]{10,})\/?(?:[?#].*)?$/.exec(raw.trim());
  return m ? `https://chat.whatsapp.com/${m[1]}` : null;
}
