// Datos del registro: usuario, teléfono y estilos favoritos.
// La lista de estilos es la misma que admite la base de datos (migración 20261129000002).

export const MUSIC_STYLES = [
  "House", "Deep house", "Disco house", "Tech house", "Afro house",
  "Melodic house", "Progressive house", "Soulful house", "Minimal", "Techno",
] as const;

/** Usuario en minúsculas, sin @ inicial; null si no cumple 3-30 caracteres de a-z, 0-9, punto o guion bajo. */
export function normalizeUsername(raw: string): string | null {
  const u = raw.trim().replace(/^@/, "").toLowerCase();
  return /^[a-z0-9._]{3,30}$/.test(u) ? u : null;
}

/** Teléfono en formato internacional (+34600111222). Un número español de 9 cifras recibe +34. */
export function normalizePhone(raw: string): string | null {
  let p = raw.trim().replace(/[\s().-]/g, "");
  if (p.startsWith("00")) p = `+${p.slice(2)}`;
  if (/^[6789]\d{8}$/.test(p)) p = `+34${p}`;
  return /^\+\d{8,15}$/.test(p) ? p : null;
}

/** Solo estilos de la lista, sin repetir. */
export function pickStyles(values: string[]): string[] {
  return MUSIC_STYLES.filter((s) => values.includes(s));
}
