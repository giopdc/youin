import { describe, expect, it } from "vitest";
import { accentFor, contrast } from "./accent";

describe("color del cartel", () => {
  it("amarillo de Elenco: se queda igual y el botón lleva texto oscuro", () => {
    expect(accentFor("#eacb16")).toEqual({ fg: "#eacb16", on: "#03051e" });
  });
  it("un color oscuro se aclara hasta leerse sobre el azul noche", () => {
    const a = accentFor("#5a1a10")!;
    expect(contrast(a.fg, "#03051e")).toBeGreaterThanOrEqual(4.5);
  });
  it("sin color válido, nada", () => {
    expect(accentFor(null)).toBeNull();
    expect(accentFor("amarillo")).toBeNull();
  });
});
