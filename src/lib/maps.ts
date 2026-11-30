import type { EventRow } from "./types";

// Enlace «Cómo llegar»: el de Google Maps que se haya pegado en el panel o,
// si no hay, una búsqueda en Google Maps con la sala, la dirección y la ciudad.
type Place = Pick<EventRow, "venue" | "address" | "city"> & { maps_url?: string | null };

export function mapsLink(e: Place): string | null {
  if (e.maps_url && /^https:\/\//i.test(e.maps_url)) return e.maps_url;
  const parts = [e.venue?.replace(/\s+·\s+/g, ", "), e.address, e.city].map((p) => p?.trim()).filter(Boolean) as string[];
  if (!e.venue && !e.address) return null;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(parts.join(", "))}`;
}
