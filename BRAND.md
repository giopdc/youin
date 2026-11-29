# You In · Brandbook

## Idea
**You In** es la respuesta a «¿te vienes?». Somos la agenda seleccionada de música electrónica en Valencia:
pocas fiestas, bien elegidas, y una forma sencilla de decir «yo voy» y de llevar a alguien contigo.

- **Promesa:** tu próxima noche, seleccionada.
- **Gesto de marca:** la invitación. Todo en la interfaz lleva a guardar un plan o a preguntarle a alguien «¿te vienes?».
- **Para quién:** quien viene por primera vez, quien ya conoce la escena y quien trae gente. Los tres caben.

## Personalidad
Cuidada como una marca de diseño, cercana como un amigo que te pasa el plan.
**Seria en lo práctico** (fechas, precios, entradas, ventas) y **cercana en los detalles** (pegatinas, puntos de color, el «?» de «¿te vienes?»).

| Somos | No somos |
|---|---|
| Seleccionados, claros, seguros, con ganas de que vengas | Ruidosos, saturados, de flyer |
| Cálidos, con humor ligero | Infantiles o con chistes forzados |
| Música primero | Precio primero |

## Voz
- Tuteo, frases cortas, verbos al principio: «Guarda el plan», «Invita a alguien», «Compra tu entrada».
- Una sola frase con chispa por pantalla, como mucho. Signos de exclamación con moderación.
- Datos exactos y sin adornos: fecha, hora, sala, precio, edad.
- Nunca prometemos acceso: «Solicitud recibida» no es «estás dentro».
- El enlace de promotor se nombra siempre como tal: «tu enlace personal de venta». Invitar a un amigo es otra cosa.

## Logotipo
Logo oficial: `public/brand/you-in-logo.jpg` (símbolo de casa con ondas y letras «YOU IN» en naranja sobre azul noche).
Se usa tal cual, completo y sin recortar, centrado en la cabecera. La cabecera lleva el mismo azul noche
que el fondo de la imagen (`#03051E`) para que el borde del cuadrado se funda con la página.
No se redibuja el símbolo ni se sustituyen las letras por texto.

## Color
| Token | Hex | Uso | Proporción |
|---|---|---|---|
| `--paper` | `#F6F3EE` | Fondo general | 60 % |
| `--card` | `#FFFFFF` | Tarjetas y formularios | 25 % |
| `--ink` | `#03051E` | Texto y botón principal (azul noche del logo) | 10 % |
| `--night` | `#03051E` | Azul noche del logo: cabecera, tinta, día elegido | — |
| `--orange` | `#E55D0B` | Naranja del logo: ofertas, invitar, acento (sustituye al antiguo ácido `#C6F432`) | 3 % |
| `--lilac` | `#CDBFFF` | Pegatina «Recomendada», «Por qué ir», programa de promotores | 1 % |
| `--coral` | `#FF6A45` | «Comprar entrada», avisos importantes | 1 % |
| `--muted` | `#6E6862` | Texto secundario | — |
| `--line` | `#E4DED4` | Bordes finos | — |

El ácido y el coral nunca van juntos en el mismo botón. Texto siempre en tinta sobre ácido, lila y coral.

## Tipografía
Solo dos familias, simples y cercanas, porque somos una comunidad que une:

- **Outfit** (títulos): redonda, clara y amable. Nombres de fiesta, salas y logotipo en **MAYÚSCULAS** con espaciado (+5 a +8 %), peso 600. Frases destacadas («Gratis hasta las 21:30») en minúsculas, peso 500.
- **Archivo** (toda la marca): una sola familia en dos anchos. Títulos en Archivo ancha (expanded), como un cartel de club; texto en Archivo fina (300). Botones y datos en 600.

Sin cursivas decorativas ni terceras fuentes. Ambas se sirven desde `public/fonts` (licencia OFL, subconjunto latino).

## Componentes
- **Botones en píldora.** Principal: tinta con texto blanco. Invitar: ácido. Comprar: coral. Secundario: blanco con borde de tinta.
- **Tarjeta de fiesta.** Cartel cuadrado con esquinas de 18 px, fecha en bloque («07 DIC»), pegatina de la lista y «con …» para los artistas.
- **Pegatinas.** Etiquetas ligeramente giradas (−2°): «Lista: gratis hasta…», «En tus planes», «Recomendada». Máximo una por tarjeta.
- **Entrada (ticket).** «Tu plan» lleva un borde perforado superior: es lo que te llevas.
- **Sin cartel.** Bloque lila con el nombre de la fiesta en mayúsculas, nunca un hueco vacío.
- **Lista por impulso.** La ventaja de la lista en grande, cuenta atrás en directo, «N personas ya se han apuntado» con puntos de color, un solo formulario y un pase «Estás dentro» con confeti al terminar.
- **Invitar.** Mensajes rápidos para elegir con un toque y contador de invitaciones enviadas.
- **Sin nombres propios del equipo.** La marca habla en nombre de You In, nunca de una persona.

## Lo que no hacemos
- Degradados arcoíris, neones o fondos oscuros saturados.
- Más de un color de acento en una misma acción.
- Inventar fechas, precios, artistas o cupos: si no está confirmado, va en borrador.
