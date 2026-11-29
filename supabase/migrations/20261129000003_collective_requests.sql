-- Solicitudes de colectivos que quieren publicar su fiesta en You In.
-- Cualquiera puede enviar una (formulario público /colectivos); solo administración las lee y las gestiona.
-- El trato actual: aparecer es gratis y el colectivo ofrece una ventaja (lista o descuento) para la comunidad.

create table public.collective_requests (
  id uuid primary key default gen_random_uuid(),
  collective text not null check (length(trim(collective)) between 1 and 120),
  contact_name text not null check (length(trim(contact_name)) between 1 and 120),
  email text not null check (email ~* '^[^\s@]+@[^\s@]+\.[^\s@]+$' and length(email) <= 200),
  phone text check (phone is null or phone ~ '^\+[0-9]{8,15}$'),
  instagram text check (instagram is null or length(instagram) <= 60),
  next_event text check (next_event is null or length(next_event) <= 300),
  ticket_url text check (ticket_url is null or (ticket_url ~* '^https://' and length(ticket_url) <= 500)),
  offer text check (offer is null or length(offer) <= 200),
  message text check (message is null or length(message) <= 1500),
  status text not null default 'nueva' check (status in ('nueva', 'en_contacto', 'publicada', 'descartada')),
  created_at timestamptz not null default now()
);

create index collective_requests_created_idx on public.collective_requests (created_at desc);

alter table public.collective_requests enable row level security;

grant insert (collective, contact_name, email, phone, instagram, next_event, ticket_url, offer, message)
  on public.collective_requests to anon, authenticated;
grant select, update (status) on public.collective_requests to authenticated;

create policy "enviar solicitud" on public.collective_requests
  for insert to anon, authenticated with check (status = 'nueva');

create policy "admin lee solicitudes" on public.collective_requests
  for select to authenticated using (public.is_admin());

create policy "admin gestiona solicitudes" on public.collective_requests
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

comment on table public.collective_requests is 'Colectivos que piden publicar su fiesta con una ventaja para la comunidad.';
