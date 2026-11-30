-- Color del cartel: la ficha usa este color en títulos, oferta, line-up y botón principal.
alter table public.events add column accent_color text check (accent_color is null or accent_color ~ '^#[0-9a-fA-F]{6}$');
comment on column public.events.accent_color is 'Color principal del cartel (#RRGGBB) para la ficha del evento.';

-- Textos del evento en inglés (opcionales: si faltan, se muestra el español).
alter table public.events
  add column description_en text,
  add column offer_text_en text check (offer_text_en is null or length(trim(offer_text_en)) between 1 and 120),
  add column offer_conditions_en text,
  add column access_conditions_en text,
  add column recommendation_en text;
