// Color principal de un cartel o logo: el tono vivo que más superficie ocupa.
// Recibe los píxeles RGBA (p. ej., de un canvas de 64×64) y devuelve #rrggbb, o null
// si el cartel no tiene ningún color vivo (foto apagada, blanco y negro…).
// 1) Agrupa por tono (bloques de 20°) para que los amarillos de un cartel cuenten juntos.
// 2) Dentro del tono ganador, se queda con la media de sus píxeles más vivos: el color que se ve.

type Px = { r: number; g: number; b: number; c: number; bin: number; w: number };

export function dominantAccent(px: Uint8ClampedArray | number[]): string | null {
  const vivid: Px[] = [];
  let total = 0;
  for (let i = 0; i + 3 < px.length; i += 4) {
    if (px[i + 3] < 128) continue; // transparente
    total++;
    const r = px[i] / 255, g = px[i + 1] / 255, b = px[i + 2] / 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, c = max - min;
    if (c === 0) continue;
    const s = c / (1 - Math.abs(2 * l - 1));
    if (s < 0.35 || l < 0.2 || l > 0.88) continue; // gris, casi negro o casi blanco
    let h = max === r ? ((g - b) / c) % 6 : max === g ? (b - r) / c + 2 : (r - g) / c + 4;
    h = (h * 60 + 360) % 360;
    vivid.push({ r: px[i], g: px[i + 1], b: px[i + 2], c, bin: Math.floor(h / 20) % 18, w: s * c * c });
  }
  const weight = new Array(18).fill(0);
  for (const p of vivid) weight[p.bin] += p.w;
  const bin = weight.indexOf(Math.max(...weight));
  if (!total || weight[bin] < total * 0.015) return null;
  const inBin = vivid.filter((p) => p.bin === bin);
  const maxC = Math.max(...inBin.map((p) => p.c));
  const top = inBin.filter((p) => p.c >= maxC * 0.8);
  const avg = (k: "r" | "g" | "b") => Math.round(top.reduce((n, p) => n + p[k], 0) / top.length);
  return "#" + [avg("r"), avg("g"), avg("b")].map((v) => v.toString(16).padStart(2, "0")).join("");
}
