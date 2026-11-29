-- Registro: usuario, teléfono y estilos favoritos en el perfil.
-- Los perfiles creados antes de este cambio quedan sin usuario ni teléfono (columnas opcionales en la tabla);
-- el formulario de registro los pide obligatorios, salvo los estilos.

alter table public.profiles
  add column username text check (username is null or username ~ '^[a-z0-9._]{3,30}$'),
  add column phone text check (phone is null or phone ~ '^\+[0-9]{8,15}$'),
  add column favorite_styles text[] not null default '{}'
    check (favorite_styles <@ array['House', 'Deep house', 'Disco house', 'Tech house', 'Afro house',
      'Melodic house', 'Progressive house', 'Soulful house', 'Minimal', 'Techno']::text[]);

create unique index profiles_username_key on public.profiles (username) where username is not null;

comment on column public.profiles.username is 'Nombre de usuario único: minúsculas, números, punto y guion bajo (3-30).';
comment on column public.profiles.phone is 'Teléfono en formato internacional (+34…).';
comment on column public.profiles.favorite_styles is 'Estilos favoritos elegidos al registrarse (opcional).';

-- Comprobar si un usuario está libre antes de registrarse (no revela nada más).
create or replace function public.username_available(p_username text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select not exists (select 1 from public.profiles p where p.username = lower(trim(p_username)));
$$;
revoke all on function public.username_available(text) from public;
grant execute on function public.username_available(text) to anon, authenticated;

-- El alta copia los datos del formulario (metadatos del registro) al perfil.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  meta jsonb := coalesce(new.raw_user_meta_data, '{}'::jsonb);
  styles text[];
begin
  select coalesce(array_agg(s), '{}') into styles
  from jsonb_array_elements_text(case when jsonb_typeof(meta -> 'favorite_styles') = 'array' then meta -> 'favorite_styles' else '[]'::jsonb end) s
  where s = any (array['House', 'Deep house', 'Disco house', 'Tech house', 'Afro house',
    'Melodic house', 'Progressive house', 'Soulful house', 'Minimal', 'Techno']);

  insert into public.profiles (id, full_name, email, username, phone, favorite_styles)
  values (
    new.id,
    coalesce(nullif(trim(meta ->> 'full_name'), ''), split_part(new.email, '@', 1)),
    new.email,
    nullif(lower(trim(meta ->> 'username')), ''),
    nullif(trim(meta ->> 'phone'), ''),
    styles
  )
  on conflict (id) do nothing;
  return new;
end;
$$;
