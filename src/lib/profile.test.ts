import { describe, expect, it } from "vitest";
import { normalizePhone, normalizeUsername, pickStyles } from "./profile";

describe("registro", () => {
  it("usuario", () => {
    expect(normalizeUsername("@Gio.Porzio_")).toBe("gio.porzio_");
    expect(normalizeUsername("ab")).toBeNull();
    expect(normalizeUsername("con espacio")).toBeNull();
    expect(normalizeUsername("ñandú")).toBeNull();
  });
  it("teléfono", () => {
    expect(normalizePhone("612 345 678")).toBe("+34612345678");
    expect(normalizePhone("+39 333 123 4567")).toBe("+393331234567");
    expect(normalizePhone("0044 7700 900123")).toBe("+447700900123");
    expect(normalizePhone("12345")).toBeNull();
    expect(normalizePhone("hola")).toBeNull();
  });
  it("estilos: solo los de la lista y sin repetir", () => {
    expect(pickStyles(["Techno", "House", "Reggaeton", "House"])).toEqual(["House", "Techno"]);
    expect(pickStyles([])).toEqual([]);
  });
});
