// Color del cartel para la ficha de cada evento.
// fg: el color para texto sobre el azul noche (se aclara si no llega a 4,5:1).
// on: el color del texto encima de un botón de ese color (azul noche o blanco, el que contraste más).
const NIGHT = "#03051e";
const WHITE = "#ffffff";

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const lum = (hex: string) => {
  const [r, g, b] = rgb(hex).map((v) => { const c = v / 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contrast = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const mix = (hex: string, to: string, t: number) => {
  const a = rgb(hex), b = rgb(to);
  return "#" + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, "0")).join("");
};

export function accentFor(hex: string | null | undefined): { fg: string; on: string } | null {
  if (!hex || !/^#[0-9a-fA-F]{6}$/.test(hex)) return null;
  let fg = hex.toLowerCase();
  for (let t = 0.1; contrast(fg, NIGHT) < 4.5 && t <= 1; t += 0.1) fg = mix(hex, WHITE, t);
  const on = contrast(NIGHT, fg) >= contrast(WHITE, fg) ? NIGHT : WHITE;
  return { fg, on };
}
