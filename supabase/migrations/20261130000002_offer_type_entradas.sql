-- Nuevo tipo de oferta: entradas a precio especial (botón «Comprar entradas»).
alter table public.events drop constraint events_offer_type_check;
alter table public.events add constraint events_offer_type_check
  check (offer_type is null or offer_type in ('lista', 'descuento', 'entradas', 'promocion', 'otra'));
