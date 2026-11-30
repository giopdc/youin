-- Menú o plan para después del evento (p. ej., la cena tras el tardeo): título, texto e imagen, con inglés opcional.
alter table public.events
  add column menu_title text check (menu_title is null or length(trim(menu_title)) between 1 and 120),
  add column menu_text text,
  add column menu_image_url text check (menu_image_url is null or (menu_image_url ~* '^https://' and length(menu_image_url) <= 500)),
  add column menu_title_en text check (menu_title_en is null or length(trim(menu_title_en)) between 1 and 120),
  add column menu_text_en text;
