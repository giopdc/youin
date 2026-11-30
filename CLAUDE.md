# You In · instrucciones para Claude

Lee `PRODUCT.md` (producto) y `BRAND.md` (marca) antes de cambiar la web. Las skills `you-in-*` de `.claude/skills/` mandan en diseño, marketing, comunicación y captación.

## Al integrar un evento

1. **Solo datos reales.** Lo que dé el usuario o la fuente oficial del evento. Lo que falte, se deja vacío (nunca se inventa colectivo, dirección, precios ni line-up).
2. **Hora de Madrid.** `starts_at` y `ends_at` se guardan en UTC: 23:00 en Madrid en diciembre = 22:00Z.
3. **Color del colectivo (automático).** Si hay cartel o logo, saca su color y guárdalo en `events.accent_color`:
   ```bash
   python3 scripts/poster_color.py <imagen>
   ```
   Si imprime «ninguno», deja `accent_color` vacío (se usa el naranja de You In). La ficha usa ese color en título, oferta, line-up y botón principal. El panel lo calcula solo al subir o pegar el cartel (`src/app/admin/PosterAccent.tsx`, mismo cálculo en `src/lib/poster-color.ts`).
4. **Cartel.** Si el usuario lo sube al chat, cópialo a `public/posters/<slug>.jpg` y usa `https://you-in.ciaterbox.workers.dev/posters/<slug>.jpg`.
5. **Inglés.** Rellena también `description_en`, `offer_text_en`, `offer_conditions_en`, `access_conditions_en` y `recommendation_en` con la traducción (los nombres propios no se traducen).
6. **Oferta.** `offer_type`: `lista`, `descuento`, `entradas` (botón «Comprar entradas»), `promocion` u `otra`. Una lista sin enlace propio no lleva botón de lista. Nunca dar a entender que todos los eventos tienen ventaja.
7. **Ubicación.** `maps_url` solo si hay un enlace exacto de Google Maps; si no, «Cómo llegar» busca sala + dirección + ciudad.

## Publicar

- Pruebas: `npx tsc --noEmit && npx vitest run`.
- Despliegue: `npm run deploy:direct` (Cloudflare Workers). Sin `.env.local` en la carpeta, o se compilará contra la base de datos local.
- Migraciones en `supabase/migrations/`, aplicadas también en el proyecto de Supabase de producción.
