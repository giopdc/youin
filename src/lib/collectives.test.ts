import { describe, expect, it } from "vitest";
import { parseCollective } from "./collectives";

const form = (o: Record<string, string>) => (k: string) => o[k] ?? "";
const base = { collective: "Elenco", contact_name: "Gio", email: "Gio@Ejemplo.com" };

describe("formulario de colectivos", () => {
  it("acepta lo mínimo y limpia los opcionales", () => {
    const r = parseCollective(form({ ...base, instagram: "https://www.instagram.com/elenco.vlc/", phone: "612345678", offer: "  Lista gratis hasta la 01:00 " }));
    expect(r.error).toBeUndefined();
    expect(r.data).toMatchObject({ email: "gio@ejemplo.com", instagram: "@elenco.vlc", phone: "+34612345678", offer: "Lista gratis hasta la 01:00", ticket_url: null, message: null });
  });
  it("pide lo obligatorio y avisa de errores concretos", () => {
    expect(parseCollective(form({ ...base, collective: "" })).error).toMatch(/colectivo/);
    expect(parseCollective(form({ ...base, email: "no-es-correo" })).error).toMatch(/correo/);
    expect(parseCollective(form({ ...base, phone: "123" })).error).toMatch(/teléfono/);
    expect(parseCollective(form({ ...base, ticket_url: "http://xceed.me/x" })).error).toMatch(/https/);
    expect(parseCollective(form({ ...base, instagram: "con espacio" })).error).toMatch(/Instagram/);
  });
});
