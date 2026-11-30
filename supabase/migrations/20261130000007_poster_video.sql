-- Vídeo que ocupa el lugar del cartel (ficha y fiesta destacada). El cartel sigue como imagen de portada del vídeo y en miniaturas.
alter table public.events add column poster_video_url text check (poster_video_url is null or (poster_video_url ~* '^https://' and length(poster_video_url) <= 500));
