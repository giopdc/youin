# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Gente de la escena:** gente de Valencia que ya sale de house y sigue a los colectivos. Viene a ver qué hay y a conseguir la lista o el descuento.
- **Gente que busca plan:** quiere salir y no conoce bien la escena. Necesita saber rápido qué fiesta hay, cuándo, dónde y si tiene ventaja.
- **Erasmus y extranjeros que viven en Valencia** y **turistas de paso.** Llegan muchas veces desde un enlace de WhatsApp o Instagram, en el móvil, con poco contexto.

La mayoría entra desde el móvil, a menudo la misma semana o el mismo día de la fiesta.

## Product Purpose

You In junta a los colectivos house de Valencia en un solo calendario. Cada colectivo promociona sus fiestas ofreciendo una ventaja para la comunidad (lista gratis, descuento o promoción), y la comunidad tiene en un solo sitio todas las fiestas y todas las ventajas. Cada fiesta lleva a su ticketera (Fourvenues, Xceed) para apuntarse o comprar, y la web invita a entrar en el grupo de WhatsApp, donde se anuncian primero las listas y los descuentos.

Es un modelo de dos lados:
- **Colectivos:** aparecer es gratis; a cambio ofrecen una ventaja para la comunidad. Envían su solicitud en `/colectivos` y el responsable cierra los datos y publica. **Decisión abierta:** si más adelante hay comisión u otro modelo, una vez formada la comunidad.
- **Comunidad:** se apunta a la lista o compra con ventaja, y entra en el grupo de WhatsApp, donde se anuncian primero las ventajas.

Éxito: más colectivos publicando con ventaja, y más gente de la comunidad apuntándose, comprando y entrando en el grupo.

## Positioning

You In es el punto de encuentro de los colectivos house de Valencia: ningún colectivo, ticketera o relaciones públicas puede decir «aquí están todos, con ventaja para la comunidad». Detrás hay alguien de la escena que organiza fiestas propias (por ejemplo, Elenco), lo que da credibilidad ante los demás colectivos.

## Operating Context

- Los datos de cada fiesta (título, colectivo, sala, fecha y hora de Madrid, cartel, line-up, oferta y enlace) se introducen una sola vez en el panel de administración (Supabase) y alimentan el calendario, el listado y la ficha.
- La compra y la lista se completan fuera, en la ticketera de cada fiesta.
- El grupo de WhatsApp es el canal donde se anuncian primero las ofertas. Su enlace está en `src/config/site.ts`.

## Capabilities and Constraints

- Next.js en Cloudflare Workers (OpenNext), datos en Supabase. Hora siempre en Europe/Madrid.
- La oferta solo existe si se ha introducido en la fiesta; la web no inventa ni deduce ofertas.
- Registro: nombre completo, usuario único, correo, teléfono (formato internacional) y estilos favoritos opcionales (lista cerrada de 10 estilos). Las cuentas anteriores a este cambio no tienen usuario ni teléfono.
- Para colectivos (`/colectivos`): qué recibe su fiesta, el trato y un formulario de solicitud. Administración → Colectivos: solicitudes con estado (nueva, en contacto, publicada, descartada).
- Administración → Usuarios: listado con búsqueda y filtro por estilo, y descarga en Excel. Copia en Google Sheets: «You In · Usuarios» en el Drive del responsable.
- **Pendiente:** política de privacidad publicada (el registro pide teléfono).
- Web solo en español por ahora. **Decisión abierta:** versión en inglés para Erasmus, extranjeros y turistas.

## Brand Commitments

- Nombre: You In («¿te vienes?»). Logo oficial en `public/brand/you-in-logo.jpg`, usado tal cual, sin redibujar.
- Voz: tuteo, frases cortas, verbos al principio, datos exactos. Nunca prometer acceso.
- Guía completa de voz y marca: `BRAND.md`.

## Evidence on Hand

- En el proyecto: carteles y vídeos reales de cada fiesta (en sus fichas), datos reales de las fiestas publicadas.
- El responsable **tiene** número de miembros del grupo de WhatsApp, cifras de asistentes a fiestas pasadas y fotos y vídeos propios, pero **todavía no están en el proyecto**. Hasta que los entregue, no se muestra ninguna cifra, opinión ni foto inventada.

## Product Principles

1. Lo real primero: solo fiestas, ofertas y cifras reales.
2. Decidir en segundos desde el móvil: fecha, sala, oferta y botón, sin buscar.
3. Cada fiesta acaba en una acción: apuntarse, comprar o entrar en el grupo.
4. Urgencia solo cuando es verdad (hoy, mañana, lista limitada).
5. Seleccionado, no saturado.
