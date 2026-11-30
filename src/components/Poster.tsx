import type { EventRow } from "@/lib/types";

// Cartel o, si no hay, un bloque de color con el nombre de la fiesta.
export function Poster({ event, size = "card", priority = false, fallbackLabel }: { event: Pick<EventRow, "poster_url" | "title">; size?: "card" | "hero"; priority?: boolean; fallbackLabel?: string }) {
  if (event.poster_url) {
    return <img className={size === "hero" ? "poster" : "thumb"} src={event.poster_url} alt={size === "hero" ? event.title : ""} loading={size === "hero" || priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} />;
  }
  return (
    <div className={`${size === "hero" ? "poster" : "thumb"} poster-fallback`} role={size === "hero" ? "img" : undefined} aria-label={size === "hero" ? fallbackLabel ?? `${event.title}: sin cartel todavía` : undefined}>
      <span>{event.title}</span>
    </div>
  );
}
