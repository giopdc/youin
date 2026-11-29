-- Oferta para la comunidad: la ventaja concreta que la fiesta da a la gente de You In
-- (acceso por lista, entrada con descuento o una promoción especial).
-- Se introduce una sola vez por fiesta y alimenta el calendario, el listado y la ficha.
-- Las fiestas sin estos campos siguen usando la ventaja de la lista (guestlist_perk).

alter table public.events
  add column offer_type text check (offer_type is null or offer_type in ('lista', 'descuento', 'promocion', 'otra')),
  add column offer_text text check (offer_text is null or length(trim(offer_text)) between 1 and 120),
  add column offer_conditions text,
  add column offer_url text check (offer_url is null or offer_url ~* '^https://');

comment on column public.events.offer_type is 'Tipo de oferta: lista, descuento, promocion u otra.';
comment on column public.events.offer_text is 'Texto exacto de la oferta, tal cual se muestra. Ej.: Lista gratis hasta la 01:00';
comment on column public.events.offer_conditions is 'Condiciones de la oferta (edad, horario, cupo…).';
comment on column public.events.offer_url is 'Enlace a la ticketera (Xceed, Fourvenues…) o a la lista de la fiesta (https). Tiene prioridad sobre ticket_url.';
