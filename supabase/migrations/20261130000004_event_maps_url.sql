-- Enlace exacto de Google Maps (opcional). Si falta, la web busca la sala, la dirección y la ciudad.
alter table public.events add column maps_url text check (maps_url is null or (maps_url ~* '^https://' and length(maps_url) <= 500));
comment on column public.events.maps_url is 'Enlace de Google Maps de la ubicación (opcional; si falta se busca por sala, dirección y ciudad).';
