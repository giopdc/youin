-- El enlace de compra ya no tiene que ser de Xceed: los colectivos usan Fourvenues,
-- la web de la sala u otras ticketeras. Se exige https y un tamaño razonable.
alter table public.events drop constraint events_ticket_url_check;
alter table public.events add constraint events_ticket_url_check
  check (ticket_url is null or (ticket_url ~* '^https://' and length(ticket_url) <= 500));
