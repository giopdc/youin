import { describe, expect, it } from "vitest";
import { arrivalSlots, parseRsvp } from "./rsvp";

const slots = arrivalSlots("2026-12-03T17:00:00Z", "2026-12-03T21:00:00Z");
const form = (o: Record<string, string>) => (k: string) => o[k] ?? "";
const ok = { full_name: "Ana Pérez", email: "Ana@Ejemplo.com", phone: "612 345 678", arrival_time: "18:30", dinner: "si", party_size: "3" };

describe("inscripción a eventos gratuitos", () => {
  it("horas de llegada cada media hora, hasta una hora antes del final (Madrid)", () => {
    expect(slots).toEqual(["18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00"]);
  });
  it("acepta una inscripción completa y normaliza correo y móvil", () => {
    expect(parseRsvp(form(ok), slots).data).toEqual({ full_name: "Ana Pérez", email: "ana@ejemplo.com", phone: "+34612345678", arrival_time: "18:30", dinner: "si", party_size: 3 });
  });
  it("rechaza datos que no cuadran", () => {
    expect(parseRsvp(form({ ...ok, arrival_time: "23:00" }), slots).error).toMatch(/hora/);
    expect(parseRsvp(form({ ...ok, dinner: "tal vez" }), slots).error).toMatch(/cena/);
    expect(parseRsvp(form({ ...ok, party_size: "0" }), slots).error).toMatch(/personas/);
    expect(parseRsvp(form({ ...ok, party_size: "11" }), slots).error).toMatch(/personas/);
    expect(parseRsvp(form({ ...ok, phone: "12" }), slots).error).toMatch(/móvil/);
  });
});
