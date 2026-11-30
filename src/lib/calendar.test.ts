import { describe, expect, it } from "vitest";
import { addMonths, byStartDate, dayLabel, monthLabel, monthWeeks, shortTitle, startDateKey, todayKey } from "./calendar";
import { offerOf, ticketCta, ticketLink } from "./offer";

describe("calendario mensual", () => {
  it("diciembre de 2026: semanas de lunes a domingo", () => {
    const w = monthWeeks({ year: 2026, month: 12 });
    expect(w[0][0]).toEqual({ key: "2026-11-30", day: 30, inMonth: false });
    expect(w[0][1]).toEqual({ key: "2026-12-01", day: 1, inMonth: true });
    expect(w.at(-1)!.at(-1)).toEqual({ key: "2027-01-03", day: 3, inMonth: false });
    expect(w.every((x) => x.length === 7)).toBe(true);
  });
  it("un mes que empieza en lunes no añade semana previa", () => {
    expect(monthWeeks({ year: 2027, month: 2 })[0][0].key).toBe("2027-02-01");
  });
  it("meses y días en español", () => {
    expect(monthLabel({ year: 2026, month: 12 })).toBe("Diciembre de 2026");
    expect(dayLabel("2026-12-25")).toBe("Viernes, 25 de diciembre");
  });
  it("avanza y retrocede de mes cruzando el año", () => {
    expect(addMonths({ year: 2026, month: 12 }, 1)).toEqual({ year: 2027, month: 1 });
    expect(addMonths({ year: 2027, month: 1 }, -1)).toEqual({ year: 2026, month: 12 });
  });
});

describe("fecha de cada fiesta (Europe/Madrid)", () => {
  it("una fiesta de viernes que acaba el sábado de madrugada va al viernes", () => {
    const viernes = { title: "A", starts_at: "2026-12-11T22:00:00Z", ends_at: "2026-12-12T05:00:00Z" }; // vie 23:00 – sáb 06:00
    expect([...byStartDate([viernes]).keys()]).toEqual(["2026-12-11"]);
  });
  it("usa la hora de Madrid, no la UTC", () => {
    expect(startDateKey("2026-12-11T23:30:00Z")).toBe("2026-12-12"); // 00:30 del sábado en Madrid
    expect(todayKey(new Date("2026-06-30T22:30:00Z"))).toBe("2026-07-01");
  });
  it("dos fiestas el mismo día, ordenadas por hora", () => {
    const g = byStartDate([
      { title: "Tarde", starts_at: "2026-12-07T21:00:00Z" },
      { title: "Pronto", starts_at: "2026-12-07T17:00:00Z" },
    ]);
    expect(g.get("2026-12-07")!.map((e) => e.title)).toEqual(["Pronto", "Tarde"]);
  });
  it("nombre corto para la casilla", () => {
    expect(shortTitle("Xmas Takeover · Navidance")).toBe("Xmas Takeover");
    expect(shortTitle("LUNES 19 | Happy Mondays")).toBe("LUNES 19");
    expect(shortTitle("Elenco House")).toBe("Elenco House");
  });
});

describe("oferta", () => {
  const base = { offer_type: null, offer_text: null, offer_conditions: null, offer_url: null, ticket_url: null };
  it("sin oferta", () => expect(offerOf(base)).toBeNull());
  it("respeta el texto exacto y el enlace propio", () => {
    const o = offerOf({ ...base, offer_type: "lista", offer_text: "Lista gratis hasta la 01:00", offer_conditions: "+18", offer_url: "https://ejemplo.com/lista" });
    expect(o).toMatchObject({ type: "lista", text: "Lista gratis hasta la 01:00", conditions: "+18", url: "https://ejemplo.com/lista", cta: "Apuntarme a la lista" });
  });
  it("ignora enlaces que no son https", () => {
    expect(offerOf({ ...base, offer_type: "descuento", offer_text: "-20 %", offer_url: "http://x.com" })?.url).toBeNull();
  });
  it("las ventajas antiguas de la lista de la app no cuentan como oferta", () => {
    expect(offerOf({ ...base, guestlist_enabled: true, guestlist_perk: "Gratis hasta las 21:30" } as typeof base)).toBeNull();
  });
  it("enlace a la ticketera: el propio de la fiesta o, si no hay, el de Xceed", () => {
    expect(ticketLink({ offer_url: "https://web.fourvenues.com/es/x", ticket_url: "https://xceed.me/y" })).toBe("https://web.fourvenues.com/es/x");
    expect(ticketLink({ offer_url: null, ticket_url: "https://xceed.me/y" })).toBe("https://xceed.me/y");
    expect(ticketCta(base)).toBe("Comprar entradas");
    expect(ticketCta({ ...base, offer_type: "lista", offer_text: "Lista gratis", offer_url: "https://web.fourvenues.com/es/lista" })).toBe("Apuntarme a la lista");
  });
});

import { whatsappGroupUrl } from "@/config/site";
describe("enlace del grupo de WhatsApp", () => {
  it("vacío o no válido: no hay botón", () => {
    expect(whatsappGroupUrl("")).toBeNull();
    expect(whatsappGroupUrl("https://wa.me/34600000000")).toBeNull();
    expect(whatsappGroupUrl("http://chat.whatsapp.com/AbCdEf123456")).toBeNull();
  });
  it("enlace de grupo válido", () => expect(whatsappGroupUrl(" https://chat.whatsapp.com/AbCdEf123456 ")).toBe("https://chat.whatsapp.com/AbCdEf123456"));
  it("quita parámetros como ?mode=gi_t", () =>
    expect(whatsappGroupUrl("https://chat.whatsapp.com/ByWnquCiJxPC4Aorcvg28e?mode=gi_t")).toBe("https://chat.whatsapp.com/ByWnquCiJxPC4Aorcvg28e"));
  it("el enlace configurado es válido", () => expect(whatsappGroupUrl()).toBe("https://chat.whatsapp.com/ByWnquCiJxPC4Aorcvg28e"));
});

import { ticketerName } from "./offer";
describe("nombre de la ticketera", () => {
  it("reconoce Fourvenues y Xceed", () => {
    expect(ticketerName("https://site.fourvenues.com/en/x")).toBe("Fourvenues");
    expect(ticketerName("https://xceed.me/es/y")).toBe("Xceed");
    expect(ticketerName("https://www.ejemplo.com/z")).toBe("ejemplo.com");
  });
});

import { weekendKeys } from "./calendar";
describe("weekendKeys", () => {
  it("de lunes a jueves, el viernes, sábado y domingo siguientes", () => {
    expect(weekendKeys("2026-11-30")).toEqual(["2026-12-04", "2026-12-05", "2026-12-06"]);
    expect(weekendKeys("2026-12-03")).toEqual(["2026-12-04", "2026-12-05", "2026-12-06"]);
  });
  it("en fin de semana, lo que queda de él", () => {
    expect(weekendKeys("2026-12-05")).toEqual(["2026-12-05", "2026-12-06"]);
    expect(weekendKeys("2026-11-29")).toEqual(["2026-11-29"]);
  });
});

import { soonLabel } from "./calendar";
describe("soonLabel", () => {
  it("solo avisa cuando la fiesta es hoy o mañana en Madrid", () => {
    expect(soonLabel("2026-12-07T19:00:00Z", "2026-12-07")).toBe("Esta noche");
    expect(soonLabel("2026-12-07T19:00:00Z", "2026-12-06")).toBe("Mañana");
    expect(soonLabel("2026-12-31T23:30:00Z", "2026-12-31")).toBe("Mañana"); // 00:30 del 1 de enero en Madrid
    expect(soonLabel("2026-12-07T19:00:00Z", "2026-12-01")).toBeNull();
    expect(soonLabel(null, "2026-12-01")).toBeNull();
  });
});

describe("lista sin enlace propio", () => {
  const base = { offer_type: "lista" as const, offer_text: "Lista gratis a través de NCLUB", offer_conditions: null, ticket_url: "https://marinabeachclub.com/x" };
  it("no manda «Apuntarme a la lista» a la venta de entradas", () => {
    expect(offerOf({ ...base, offer_url: null })?.url).toBeNull();
    expect(ticketCta({ ...base, offer_url: null })).toBe("Comprar entradas");
    expect(ticketLink({ ...base, offer_url: null })).toBe("https://marinabeachclub.com/x");
  });
  it("con enlace propio, el botón es el de la lista", () => {
    expect(ticketCta({ ...base, offer_url: "https://site.fourvenues.com/l" })).toBe("Apuntarme a la lista");
  });
});
