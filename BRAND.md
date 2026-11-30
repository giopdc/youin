# You In · Brandbook

Contexto del producto (público, propósito, datos disponibles): ver [PRODUCT.md](PRODUCT.md).
Esta guía describe la marca **tal como está publicada** en la web. Si cambias la web, cambia esta guía.

## Idea
**You In** es la respuesta a «¿te vienes?». Junta a los colectivos house de Valencia en un solo calendario:
cada colectivo promociona su fiesta con una ventaja para la comunidad (lista gratis, descuento o promoción).

- **Lema:** «Estás en casa.» Familiar a propósito: juega con la casa del logo y con «estar dentro» (you in).
- **Frase de apoyo** (la que diferencia): «Las fiestas house de Valencia en un solo calendario. Algunas, con lista o descuento.»
- **«Casa» se reserva para el lema** (portada y entrada). En el resto de textos se dice «comunidad», para que no se gaste.
- **Menos texto:** si un bloque ya se entiende por su lista, botón o imagen, sobra el párrafo. Nunca dar a entender que todas las fiestas tienen ventaja.
- **Gesto de marca:** decir «yo voy». Toda pantalla acaba en una acción: apuntarse a la lista, comprar la entrada o entrar en el grupo de WhatsApp.
- **Para quién:** dos lados. La comunidad (gente de la escena, gente que busca plan, Erasmus y extranjeros, turistas) y los colectivos house de Valencia que quieren llegar a ella.

## La rueda de la comunidad
El mensaje que explica por qué compartir: **esto lo hacemos entre todos.** Se habla a quien lee (tú) como parte de la comunidad (nuestra, nos).
1. Invitas a tu gente. 2. La comunidad crece. 3. Más colectivos se suman. 4. Llegan más listas y descuentos. Y vuelta a empezar.
Se dice como lo que buscamos, nunca como garantía: «mejores ventajas podremos pedirles», no «tendrás descuentos».

## Personalidad
Nocturna y cuidada, como el cartel de un buen club. Cercana como un amigo que te pasa el plan.
**Seria en lo práctico** (fecha, hora, sala, oferta, enlace) y **cercana en el tono**.

| Somos | No somos |
|---|---|
| Seleccionados, claros, con ganas de que vengas | Ruidosos, saturados, de flyer genérico |
| Música primero | Precio primero |
| Urgencia cuando es verdad | Prisas inventadas, «últimas plazas» sin dato |

## Voz
Perfil sacado de los textos publicados en la web (portada, ficha y grupo):

- **Ritmo:** frases cortas, una idea por frase. Tuteo siempre.
- **Botones:** verbo + objeto, en primera persona cuando es una decisión del usuario: «Apuntarme a la lista», «Unirme al grupo de WhatsApp», «Comprar entradas», «Ver la fiesta».
- **Datos:** exactos y sin adornos: «Lista gratis, LIMITADA hasta las 22:00», «Lunes, 7 de diciembre · 20:00 – 06:00, Palau Alameda».
- **Ofertas:** se copian tal cual las da el organizador, sin reescribirlas ni exagerarlas.
- **Urgencia:** solo con un hecho detrás («Esta noche», «Mañana», una hora límite real).
- **Quitar miedo:** decir lo que es verdad y tranquiliza («Entrar en el grupo es gratis y puedes salir cuando quieras», «Te llevamos a Fourvenues para completarlo»).

Nunca:
- prometer acceso («estás dentro») cuando la lista la gestiona la ticketera;
- inventar cifras, opiniones, asistentes o miembros del grupo;
- etiquetas pequeñas en mayúsculas encima de los títulos;
- exclamaciones en serie, emojis en la interfaz o preguntas gancho.

## Logotipo
Logo oficial: `public/brand/you-in-logo.jpg` (símbolo de casa con ondas y letras «YOU IN» en naranja sobre azul noche).
Se usa tal cual, completo y sin recortar, centrado en la cabecera, sobre el mismo azul noche (`#03051E`) para que el
borde de la imagen se funda con la página. No se redibuja el símbolo ni se sustituyen las letras por texto.

## Color
La web pública es azul noche de principio a fin (portada, ficha y página de error).

| Token | Hex | Uso |
|---|---|---|
| `--night` | `#03051E` | Fondo de toda la web pública (el del logo) |
| `--night-2` | `#0C1033` | Superficies: días del calendario, bloques de la ficha |
| `--night-3` | `#161B4A` | Superficie al pasar el ratón |
| `--snow` | `#EDEBF5` | Texto principal y día elegido |
| `--lavender` | `#8E90B3` | Texto secundario (contraste ≥ 4,5:1 sobre la noche) |
| `--orange` | `#E55D0B` | Naranja del logo: ofertas, botón principal («Apuntarme a la lista») |
| `--orange-hi` | `#FF8A3D` | Naranja sobre fondo oscuro para texto: oferta en el listado, cuenta atrás |
| `--wa` | `#25D366` | **Solo** el botón «Unirme al grupo de WhatsApp». Es el único verde de la web |

Reglas:
- Un solo botón naranja por bloque; el resto, en contorno.
- Sobre naranja y verde, el texto va en azul noche.
- Las ondas del logo (anillos) solo marcan los días con oferta en el calendario.
- Sin halos de color ni degradados decorativos. Sombras neutras con desplazamiento.

El panel de administración conserva los colores claros antiguos (`--paper`, `--card`, `--ink`); no es parte de la web pública.

## Tipografía
Dos familias (licencia OFL, servidas desde `public/fonts`):

- **Outfit** (títulos): nombres de fiesta, lema, ofertas y números grandes. Peso 600–700; nombres de fiesta en mayúsculas con algo de espaciado.
- **DM Sans** (texto): párrafos, etiquetas, formularios y botones. Texto en peso 300, botones y datos en 600.

Es la regla de la skill `you-in-diseno` (`.claude/skills/you-in-diseno/SKILL.md`). Archivo ya no se usa.

## Componentes
- **Portada:** lema y frase de apoyo, la próxima fiesta con ventaja (cartel ligeramente inclinado, oferta, cuenta atrás, botones naranja y verde) y, debajo, el calendario.
- **Calendario:** lunes a domingo, hora de Madrid. Día con oferta en naranja con las ondas del logo; día elegido en blanco nieve; hoy con aro naranja.
- **Listado tipo flyer:** una línea por fiesta (fecha grande, nombre, sala y colectivo, oferta en naranja). Se abre al tocarla con cartel, line-up y botones. Filtros «Todas», «Con oferta», «Este finde».
- **Franja de colaboradores:** lo primero de la portada, bajo la cabecera y a todo el ancho. Frase «Estos colectivos ya son parte de la familia.» en Outfit sobre el azul noche de la página y debajo una banda blanco nieve que se desliza en bucle: logo de Instagram, @ en azul noche y nombre en naranja oscuro (`#A8430A`, para que se lea sobre claro). Cada uno abre su Instagram. Sin insignias de verificado. Se para al pasar el ratón y queda quieta con «reducir movimiento». Datos en `src/config/collectives.ts`, logos en `public/collectives/`.
- **Para colectivos:** qué recibe su fiesta, el trato (gratis a cambio de una ventaja), tres pasos y la solicitud.
- **Ficha:** nombre, colectivo debajo, datos en píldoras, bloque de oferta con un botón naranja, line-up por salas, «Tu plan», «Antes de ir» y el grupo.
- **Botones en píldora** que se hunden al pulsarlos (`scale(.97)`).
- **Sin cartel:** bloque azul noche con el nombre de la fiesta en naranja, nunca un hueco vacío.

## Interacción
Sencilla y con intención: cada movimiento responde a algo que hace la persona, salvo una entrada al abrir la portada.
- **Entrada a la web:** pantalla azul noche con el logo real, sus ondas abriéndose como surcos de vinilo y «Estás en casa.»; sube como una cortina a los 2 segundos. Una vez por visita, se salta tocando, con «Entrar» o Esc, y no aparece con «reducir movimiento».
- **Al abrir la portada:** el lema y la fiesta destacada suben en cascada mientras sube la cortina; el cartel cae sobre la pared.
- **Al tocar:** botones que se hunden; fiestas del listado que se despliegan y se pueden cerrar a mitad.
- **Al elegir:** la píldora de los filtros se desliza; el mes del calendario se desliza hacia el lado al que vas.
- **Al pasar y al bajar:** con ratón, el cartel asoma junto al cursor (listado y calendario); en el móvil, al dejar atrás la fiesta destacada aparece abajo una barra para apuntarse.
- Movimientos de menos de 0,3 s con salida rápida y frenada suave. Nada late ni aparece al hacer scroll. Con «reducir movimiento», todo queda quieto.

## Lo que no hacemos
- Inventar fechas, precios, artistas, ofertas, cupos o cifras.
- Más de un color de acento en una misma acción.
- Animaciones que laten sin parar o aparecen al hacer scroll.
- Fotos de banco de imágenes en lugar del material real de las fiestas.
