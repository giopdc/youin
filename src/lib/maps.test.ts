import { describe, expect, it } from "vitest";
import { mapsLink } from "./maps";

describe("cómo llegar (Google Maps)", () => {
  it("busca sala, dirección y ciudad", () => {
    expect(mapsLink({ venue: "Palau Alameda", address: "Carrer de l'Arquitecte Mora, 2", city: "Valencia" }))
      .toBe("https://www.google.com/maps/search/?api=1&query=Palau%20Alameda%2C%20Carrer%20de%20l'Arquitecte%20Mora%2C%202%2C%20Valencia");
  });
  it("convierte «·» de la sala en coma", () => {
    expect(mapsLink({ venue: "Playa Palapa · Marina Beach Club", address: null, city: "Valencia" }))
      .toBe("https://www.google.com/maps/search/?api=1&query=Playa%20Palapa%2C%20Marina%20Beach%20Club%2C%20Valencia");
  });
  it("usa el enlace pegado en el panel si lo hay", () => {
    expect(mapsLink({ venue: "La Valenciana", address: null, city: "Valencia", maps_url: "https://maps.app.goo.gl/abc" })).toBe("https://maps.app.goo.gl/abc");
  });
  it("sin sala ni dirección, no hay enlace", () => {
    expect(mapsLink({ venue: null, address: null, city: "Valencia" })).toBeNull();
  });
});
