import { describe, expect, it } from "vitest";
import { dominantAccent } from "./poster-color";

const fill = (parts: [number, [number, number, number]][]) => {
  const out: number[] = [];
  for (const [n, [r, g, b]] of parts) for (let i = 0; i < n; i++) out.push(r, g, b, 255);
  return out;
};

describe("color principal del cartel", () => {
  it("cartel negro con letras amarillas: amarillo", () => {
    const hex = dominantAccent(fill([[3000, [12, 12, 12]], [900, [234, 203, 22]], [200, [255, 255, 255]]]))!;
    expect(hex).toMatch(/^#e[0-9a-f]c[0-9a-f]1[0-9a-f]$/);
  });
  it("gana el color vivo aunque haya más gris", () => {
    expect(dominantAccent(fill([[3000, [128, 128, 128]], [400, [229, 93, 11]]]))).not.toBeNull();
  });
  it("foto apagada o blanco y negro: sin color", () => {
    expect(dominantAccent(fill([[2000, [20, 20, 20]], [2000, [240, 240, 240]], [500, [120, 118, 116]]]))).toBeNull();
  });
});
