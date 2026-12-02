// Colectivos house de Valencia que aparecen en la cinta de la portada.
// Logo en public/collectives/<slug>.jpg (cuadrado, 320 px). Solo datos reales.
export type Collective = { slug: string; name: string; instagram: string };

export const COLLECTIVES: Collective[] = [
  { slug: "apagon", name: "Apagón", instagram: "apagon.esp" },
  { slug: "the-howl-crew", name: "The Howl Crew", instagram: "thehowlcrew" },
  { slug: "elenco-house", name: "Elenco House", instagram: "elenco_house" },
  { slug: "dias-de-campo", name: "Días de Campo", instagram: "diasdecampo_fest" },
  { slug: "thebasement", name: "theBasement", instagram: "thebasementsound" },
  { slug: "nord-collective", name: "Nord Collective", instagram: "nordcollective_" },
  { slug: "coyote", name: "Coyote", instagram: "coyote.theride" },
  { slug: "siroco", name: "Siroco", instagram: "siroco.it" },
  { slug: "parafernalia", name: "Parafernalia", instagram: "parafernaliaparties" },
  { slug: "delirio", name: "Delirio", instagram: "delirioisinthehouse" },
  { slug: "culture-sound", name: "Culture Sound", instagram: "culturesound__" },
];
