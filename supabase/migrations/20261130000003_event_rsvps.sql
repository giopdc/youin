-- Inscripciones a eventos gratuitos (p. ej., el tardeo de You In en La Valenciana).
-- Sin cuenta: cualquiera se apunta desde la ficha; solo administración lee las inscripciones.
-- Preguntas: hora prevista de llegada, interés en la cena posterior y cuántas personas vienen.

alter table public.events add column rsvp_enabled boolean not null default false;
comment on column public.events.rsvp_enabled is 'Muestra en la ficha el formulario de inscripción (evento gratuito con aforo a controlar).';

create table public.event_rsvps (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events (id) on delete cascade,
  full_name text not null check (length(trim(full_name)) between 1 and 120),
  email text not null check (email ~* '^[^\s@]+@[^\s@]+\.[^\s@]+$' and length(email) <= 200),
  phone text not null check (phone ~ '^\+[0-9]{8,15}$'),
  arrival_time text not null check (arrival_time ~ '^[0-2][0-9]:[0-5][0-9]$'),
  dinner text not null check (dinner in ('si', 'no', 'quiza')),
  party_size int not null check (party_size between 1 and 10),
  created_at timestamptz not null default now(),
  unique (event_id, email)
);

create index event_rsvps_event_idx on public.event_rsvps (event_id, created_at desc);

alter table public.event_rsvps enable row level security;

grant insert (event_id, full_name, email, phone, arrival_time, dinner, party_size) on public.event_rsvps to anon, authenticated;
grant select on public.event_rsvps to authenticated;

-- Solo en eventos publicados con la inscripción abierta.
create policy "inscribirse" on public.event_rsvps
  for insert to anon, authenticated
  with check (exists (select 1 from public.events e where e.id = event_id and e.status = 'published' and e.rsvp_enabled));

create policy "admin lee inscripciones" on public.event_rsvps
  for select to authenticated using (public.is_admin());

comment on table public.event_rsvps is 'Inscripciones a eventos gratuitos: hora de llegada, cena posterior y número de personas.';
