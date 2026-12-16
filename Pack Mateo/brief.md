# Brief de la marca
> **Estudiante:** este archivo lo genera la IA (fase 2) a partir de tu
plan aprobado. Revísalo antes de usar Cline: todo lo que dice aquí es lo
que se va a construir.
> Si algo dice `POR DEFINIR`, decídelo tú y pídele a la IA que lo
actualice.
>
> **Agente:** este brief es la única fuente de decisiones de diseño y
contenido.
> Si un campo que necesitas dice `POR DEFINIR` o está vacío, **detente y
pregunta**: no inventes, no busques en otros archivos, no supongas.
> Copia los textos tal cual están escritos (no los reescribas ni
"mejores").

## 1. Marca
| Campo | Decisión |
| --- | --- |
| Nombre de la marca | DISTRICT |
| Tipo | ficticia |
| Qué hace, en una frase | DISTRICT es una marca de ropa masculina especializada en streetwear, que ofrece prendas urbanas, modernas y cómodas para expresar la personalidad a través de la moda. |
| Para quién es (público) | Hombres jóvenes de 18 a 30 años interesados en la moda urbana, las tendencias streetwear y las prendas cómodas con diseños modernos y personalidad. |
| Personalidad (3 adjetivos) | Moderna, Urbana, Auténtica |
| Eslogan | OWN YOUR DISTRICT. |
| Descripción para Google (máx. 155 caracteres) | DISTRICT es una marca de streetwear masculino con prendas urbanas, modernas y cómodas para expresar tu estilo y personalidad. |

## 2. Referencias
Qué tomar de cada sitio de referencia (las capturas están en el plan,
`pack/plan.pdf`).
| Ref | Sitio | Detalle que tomamos | Dónde se aplica |
| --- | --- | --- | --- |
| 1a | Stüssy (stussy.com) | Fotografías editoriales de estilo urbano que transmiten la identidad de la marca. | Inicio – Portada |
| 1b | Stüssy (stussy.com) | Catálogo visual con fotografías de productos y navegación sencilla. | Tienda – Catálogo |
| 2a | Carhartt WIP (carhartt-wip.com) | Organización clara de categorías y filtros para encontrar prendas. | Tienda – Catálogo |
| 2b | Carhartt WIP (carhartt-wip.com) | Presentación de productos con fotografías, información y opciones de compra. | Detalle del producto |

## 3. Paleta de color
Exactamente estos 7 colores, en hex (`#1a1a1a`). No se agregan otros.
`npm run verificar` exige contraste 4.5:1 o más en: `texto` sobre `fondo`
y `superficie`, `texto-suave` sobre `fondo`, `marca-contraste` sobre
`marca`.
| Token | Hex | Para qué se usa |
| --- | --- | --- |
| `fondo` | `#FFFFFF` | Fondo de toda la página |
| `superficie` | `#C8D1D9` | Tarjetas, bloques destacados |
| `texto` | `#000000` | Texto principal |
| `texto-suave` | `#0644FB` | Texto secundario, etiquetas |
| `borde` | `#7636DE` | Líneas y bordes |
| `marca` | `#FD4703` | Color principal: botones, resaltados |
| `marca-contraste` | `#BEF436` | Texto que va encima de `marca` |

## 4. Tipografías
Archivos (`.woff2`, `.woff`, `.ttf` u `.otf`) en `pack/fuentes/`. Solo
fuentes con licencia libre.
| Uso | Nombre de la fuente | Archivo(s) en `pack/fuentes/` | Grosores |
| --- | --- | --- | --- |
| Títulos | Outfit | `pack/fuentes/Titulos.ttf` | Variable |
| Texto | Inconsolata | `pack/fuentes/Textos.ttf` | Variable |

## 5. Forma
| Decisión | Opciones | Decisión |
| --- | --- | --- |
| Esquinas (`radio`) | `0px` recto · `4px` · `8px` · `16px` · `9999px` píldora | `8px` |
| Grosor de borde | `0px` sin borde · `1px` · `2px` · `3px` | `1px` |
| Sombra | `none` · suave `0 4px 12px rgb(0 0 0 / 0.12)` · dura `4px 4px 0 0 <hex de borde>` | `none` |
| Ancho máximo del contenido | `max-w-3xl` estrecho · `max-w-5xl` medio · `max-w-7xl` ancho | `max-w-7xl` |

## 6. Animación
| Decisión | Opciones | Decisión |
| --- | --- | --- |
| Intensidad | `ninguna` · `sutil` · `marcada` | `sutil` |

## 7. Logo y menú
| Decisión | Opciones | Decisión |
| --- | --- | --- |
| Logo (archivo en `pack/logos/` + texto alternativo) | o "sin logo, solo nombre" | sin logo, solo nombre (`DISTRICT®`, texto alternativo: `DISTRICT, marca de ropa masculina streetwear`) |
| Tipo de menú | `barra` (enlaces siempre visibles) · `desplegable` (botón "Menú" en celular y tablet, barra en computadora) · `desplegable-siempre` (botón en todas las pantallas) | `desplegable` |
| Encabezado fijo arriba al bajar | `sí` · `no` | `sí` |

## 8. Mapa del sitio
Una fila por página. La primera es Inicio.
| Página | Ruta | Archivo | Texto en el menú | Título de la pestaña |
| --- | --- | --- | --- | --- |
| Inicio | `/` | `src/pages/index.astro` | Inicio | DISTRICT® – Own Your District |
| Tienda | `/tienda` | `src/pages/tienda.astro` | Tienda | Tienda – DISTRICT® |
| Nuevas Colecciones | `/nuevas-colecciones` | `src/pages/nuevas-colecciones.astro` | Nuevas colecciones | New Arrivals – DISTRICT® |
| Sobre District | `/sobre-district` | `src/pages/sobre-district.astro` | Sobre District | Sobre nosotros – DISTRICT® |
| Contacto | `/contacto` | `src/pages/contacto.astro` | Contacto | Contacto – DISTRICT® |
| Carrito | `/carrito` | `src/pages/carrito.astro` | Carrito | Mi carrito – DISTRICT® |
| Producto | `/producto/playera-logo-tee` | `src/pages/producto/playera-logo-tee.astro` | ninguno (accesible desde Tienda) | POR DEFINIR |

## 9. Contenido por página
Una sub-sección por página del mapa, y dentro sus secciones en orden de
arriba hacia abajo.
La **disposición** describe el boceto en palabras (el agente no ve
imágenes).
La primera sección de Inicio lleva el título principal (`<h1>`); en las
demás páginas, la primera sección también lleva el `<h1>` de esa página.

### Página: Inicio (`/`)
#### Sección: Portada
- **id:** `inicio`
- **Título:** OWN YOUR DISTRICT.
- **Texto:** ninguno (indicador `01 — 03`)
- **Elementos:** ninguno (indicador `01 — 03` y flechas `← →`)
- **Imágenes:** `pack/imagenes/portada-district.jpg` — Modelo masculino con gafas de sol y hoodie negro DISTRICT en un entorno urbano
- **Botones:** Explorar colección → `/nuevas-colecciones`
- **Disposición:** celular: fotografía a pantalla completa o adaptada al ancho del dispositivo, título `OWN YOUR DISTRICT` sobre la imagen, botón `Explorar colección` debajo e indicador `01 — 03` en la parte inferior, organizados verticalmente / computadora: bloque de ancho completo con fotografía oscura de fondo, título `OWN YOUR DISTRICT.` grande a la izquierda en blanco, botón debajo del título, indicador `01 — 03` abajo a la izquierda y flechas `← →` abajo a la derecha.
- **Referencia aplicada:** `1a` (Stüssy: fotografías editoriales de estilo urbano que transmiten la identidad de la marca)

#### Sección: Categorias
- **id:** `categorias`
- **Título:** Categorías
- **Texto:** ninguno
- **Elementos:**
  - `Playeras` — Diseños urbanos para todos los días.
  - `Hoodies` — Comodidad con actitud.
  - `Pantalones` — Encuentra tu estilo.
  - `Accesorios` — Los detalles hacen la diferencia.
- **Imágenes:**
  - `pack/imagenes/playera.jpg` — Camiseta negra DISTRICT de estilo oversized
  - `pack/imagenes/hoodie.jpg` — Hoodie negro masculino con diseño urbano
  - `pack/imagenes/pantalon.jpg` — Pantalón negro de estilo streetwear
  - `pack/imagenes/gorra.jpg` — Gorra negra con logotipo DISTRICT
- **Botones:** Ver todo → `/tienda`
- **Disposición:** celular: cuadrícula de dos columnas, con fotografía, nombre de categoría y descripción breve debajo de cada imagen / computadora: fila superior con el título `Categorías` a la izquierda y el enlace `Ver todo →` a la derecha; debajo, 4 columnas iguales con tarjetas cuadradas, imagen centrada en cada tarjeta y nombre de la categoría con su descripción breve debajo de cada imagen.
- **Referencia aplicada:** ninguna

#### Sección: SobreDistrict
- **id:** `sobre-district`
- **Título:** DISTRICT®
- **Texto:** Más que ropa, una actitud.
- **Elementos:** ninguno
- **Imágenes:** `pack/imagenes/campana-district.jpg` — Modelo masculino de espaldas usando una camiseta blanca oversized con diseño gráfico urbano
- **Botones:** Conoce más → `/sobre-district`
- **Disposición:** celular: primero el bloque morado con el texto y el botón, y debajo la fotografía ocupando todo el ancho disponible / computadora: bloque dividido en 2 columnas (50/50); columna izquierda con fondo morado, título `DISTRICT®`, texto `Más que ropa, una actitud.` y enlace `Conoce más →`; columna derecha con fotografía a sangre completa.
- **Referencia aplicada:** ninguna

### Página: Tienda (`/tienda`)
#### Sección: Catalogo
- **id:** `catalogo`
- **Título:** SHOP ALL
- **Texto:** Explora nuestra colección de ropa masculina y encuentra las prendas que se adaptan a tu estilo. Diseños urbanos, comodidad y personalidad en cada detalle.
- **Elementos:**
  - `1. Ropa` — Prendas esenciales para construir un estilo urbano y auténtico. (`Playeras`, `Hoodies y sudaderas`, `Pantalones`, `Chaquetas`)
  - `2. Accesorios` — Complementa tus outfits con detalles que marcan la diferencia. (`Gorras`, `Bolsos`, `Accesorios urbanos`)
  - `3. Lifestyle` — Prendas y complementos inspirados en la cultura streetwear. (`Colecciones especiales`, `Ediciones limitadas`)
  - `DISTRICT Logo Tee` — Camiseta negra oversized con logotipo DISTRICT. Precio de referencia: `$38.00`.
  - `Hoodie Essential` — Sudadera negra de diseño minimalista y corte cómodo. Precio de referencia: `$88.00`.
  - `DISTRICT Baggy Pants` — Pantalón de estilo urbano con silueta holgada. Precio de referencia: `$55.00`.
  - `DISTRICT Cap` — Gorra negra con logotipo de la marca. Precio de referencia: `$25.00`.
  - Filtros: `Categoría`, `Talla`, `Precio`, `Color`, `Disponibilidad`. Ordenar por: `Más recientes`, `Más vendidos`, `Precio menor a mayor`, `Precio mayor a menor`.
- **Imágenes:**
  - `pack/imagenes/playera-logo-tee.jpg` — Camiseta negra DISTRICT.
  - `pack/imagenes/hoodie-essential.jpg` — Sudadera negra DISTRICT.
  - `pack/imagenes/baggy-pants.jpg` — Pantalón urbano negro.
  - `pack/imagenes/district-cap.jpg` — Gorra negra DISTRICT.
- **Botones:**
  - Ver producto → `/producto/playera-logo-tee`
  - Agregar al carrito → `/carrito` (añade el producto seleccionado al carrito)
- **Disposición:** celular: filtros en un botón desplegable y productos en una cuadrícula de dos columnas / computadora: filtros en una columna lateral izquierda y productos en una cuadrícula de cuatro columnas.
- **Referencia aplicada:** `1b` (Stüssy: catálogo visual con fotografías de productos y navegación sencilla) y `2a` (Carhartt WIP: organización clara de categorías y filtros para encontrar prendas)

### Página: Nuevas Colecciones (`/nuevas-colecciones`)
#### Sección: Colecciones
- **id:** `colecciones`
- **Título:** NEW ARRIVALS
- **Texto:** Descubre las últimas propuestas de DISTRICT. Explora nuestras colecciones y encuentra nuevos diseños inspirados en la cultura urbana y las tendencias streetwear.
- **Elementos:**
  - `1. OTOÑO / INVIERNO` — Prendas pensadas para combinar comodidad y estilo durante los días más fríos.
  - `2. PRIMAVERA / VERANO` — Diseños ligeros y versátiles para crear outfits frescos con personalidad.
  - `3. EDICIONES ESPECIALES` — Colecciones exclusivas con diseños diferentes para quienes buscan destacar.
- **Imágenes:**
  - `pack/imagenes/otono-invierno.jpg` — Modelo masculino con hoodie y pantalón urbano.
  - `pack/imagenes/primavera-verano.jpg` — Modelo masculino con camiseta oversized.
  - `pack/imagenes/ediciones-especiales.jpg` — Campaña de prendas gráficas exclusivas.
- **Botones:**
  - EXPLORAR COLECCIÓN → `/tienda` (catálogo de Otoño / Invierno dentro de `/tienda`)
  - EXPLORAR COLECCIÓN → `/tienda` (catálogo de Primavera / Verano dentro de `/tienda`)
  - DESCUBRIR EDICIÓN → `/tienda` (catálogo de Ediciones Especiales dentro de `/tienda`)
- **Disposición:** celular: tarjetas apiladas verticalmente, con fotografías, títulos y botones / computadora: tres bloques visuales grandes, uno por colección.
- **Referencia aplicada:** ninguna

### Página: Sobre District (`/sobre-district`)
#### Sección: HistoriaValores
- **id:** `historia-valores`
- **Título:** MORE THAN A BRAND.
- **Texto:** DISTRICT nace de la cultura urbana y de la libertad de vestir sin seguir reglas. Somos una marca de ropa masculina que busca ofrecer prendas que combinan comodidad, personalidad y tendencias streetwear. Creemos que la moda es una forma de expresar quién eres, por eso buscamos crear una identidad donde cada persona pueda encontrar su propio estilo.
- **Elementos:**
  - `Nuestra historia` — DISTRICT surge como una propuesta de moda masculina inspirada en el streetwear, con el objetivo de ofrecer prendas modernas y versátiles para el día a día.
  - `Autenticidad` — cada persona tiene su propia identidad y merece expresarla.
  - `Libertad` — creemos que no existen reglas para construir tu estilo.
  - `Actitud` — la confianza y la personalidad son parte de lo que vistes.
  - `Nuestra comunidad` — Queremos conectar con personas que comparten el interés por la moda urbana, las tendencias y la expresión individual.
  - Frase final: `OWN YOUR DISTRICT.`
- **Imágenes:**
  - `pack/imagenes/historia-district.jpg` — Fotografía editorial de moda masculina urbana.
  - `pack/imagenes/valores-district.jpg` — Modelos con prendas streetwear en un entorno urbano.
  - `pack/imagenes/comunidad-district.jpg` — Grupo de jóvenes usando outfits urbanos.
- **Botones:** EXPLORAR COLECCIÓN → `/tienda`
- **Disposición:** celular: título, texto, imagen y valores organizados verticalmente / computadora: texto e imagen en dos columnas, con una sección inferior dedicada a los valores y la comunidad.
- **Referencia aplicada:** ninguna

### Página: Contacto (`/contacto`)
#### Sección: AtencionCliente
- **id:** `atencion-cliente`
- **Título:** CONTÁCTANOS.
- **Texto:** ¿Tienes alguna pregunta sobre nuestros productos, pedidos o envíos? Estamos aquí para ayudarte. Escríbenos y nuestro equipo te brindará asistencia.
- **Elementos:**
  - `¿Cómo puedo realizar una compra?` — Selecciona tus prendas favoritas, elige la talla y agrégalas al carrito. Después podrás completar tus datos y finalizar el pedido.
  - `¿Realizan envíos a todo Ecuador?` — Sí, la propuesta de DISTRICT contempla envíos a diferentes ciudades del Ecuador. Los detalles se mostrarán al momento de la compra.
  - `¿Cómo puedo consultar las tallas?` — Cada producto cuenta con una guía de tallas para ayudarte a seleccionar la opción adecuada.
  - `¿Puedo solicitar un cambio o devolución?` — Puedes comunicarte con nuestro equipo para conocer las condiciones y recibir asistencia.
  - `Atención al cliente` — En DISTRICT queremos ofrecerte una experiencia de compra sencilla. Si necesitas ayuda, puedes comunicarte con nosotros mediante el formulario o nuestras redes sociales.
  - `Formulario` — Campos: `Nombre completo.`, `Correo electrónico.`, `Asunto.`, `Mensaje.`
  - `Redes sociales` — Síguenos para conocer nuestras novedades, colecciones y lanzamientos.
- **Imágenes:** ninguna
- **Botones:**
  - ENVIAR MENSAJE → acción de envío del formulario
  - Instagram → POR DEFINIR
  - TikTok → POR DEFINIR
- **Disposición:** celular: título, texto, preguntas frecuentes y formulario apilados verticalmente / computadora: formulario a la izquierda e información de atención al cliente a la derecha.
- **Referencia aplicada:** ninguna

### Página: Carrito (`/carrito`)
#### Sección: ResumenCompra
- **id:** `resumen-compra`
- **Título:** YOUR BAG – Resumen de compra.
- **Texto:** ninguno
- **Elementos:**
  - `Playera Logo Tee` — Talla: `M`, cantidad `1`, `$38.00`
  - `Hoodie Essential` — Talla: `L`, cantidad `1`, `$88.00`
  - `Subtotal` — `$126.00`
  - `Envío` — `Gratis`
  - `Total` — `$126.00`
- **Imágenes:**
  - `pack/imagenes/miniatura-playera.jpg` — Camiseta negra DISTRICT Logo Tee.
  - `pack/imagenes/miniatura-hoodie.jpg` — Hoodie negro DISTRICT Essential.
- **Botones:**
  - Proceder al pago → `/checkout` (POR DEFINIR si tendrá página propia)
  - Seguir comprando → `/tienda`
- **Disposición:** celular: título `YOUR BAG`, productos en tarjetas verticales con fotografía pequeña a la izquierda, nombre, talla y precio a la derecha, controles para modificar cantidad, opción para eliminar productos, resumen de compra debajo, total destacado, botón `Proceder al pago` a lo ancho de la pantalla y enlace `Seguir comprando` debajo / computadora: lista vertical de artículos con miniatura a la izquierda, nombre, talla, selector `- 1 +`, precio e icono de eliminar a la derecha; debajo, filas alineadas de `Subtotal`, `Envío` y `Total`; debajo, botón de ancho completo `Proceder al pago →` y enlace centrado `Seguir comprando`.
- **Referencia aplicada:** ninguna

### Página: Producto (`/producto/playera-logo-tee`)
#### Sección: ProductoDetalle
- **id:** `producto-detalle`
- **Título:** Playera Logo Tee
- **Texto:** Camiseta de algodón premium con logo DISTRICT. Corte oversized.
- **Elementos:**
  - Precio: `$38.00`, Valoración: `(4.8)`, Tallas: `S`, `M`, `L`, `XL`, selector de cantidad
  - `DESCRIPCIÓN` — La DISTRICT Logo Tee es una camiseta masculina de estilo urbano, diseñada para quienes buscan comodidad y personalidad en sus outfits. Cuenta con un corte oversized y un diseño minimalista con el logotipo de DISTRICT. Material: algodón. Corte: oversized. Color: negro. Tallas: S, M, L y XL.
  - `ENVÍOS Y DEVOLUCIONES` — Realizamos envíos a las diferentes ciudades del Ecuador. Los tiempos y costos de entrega se informarán durante el proceso de compra. Si tu producto presenta algún inconveniente, podrás comunicarte con nuestro equipo de atención al cliente para recibir asistencia con tu solicitud de cambio o devolución, de acuerdo con las políticas de la marca.
  - `GUÍA DE TALLAS` — Consulta las medidas antes de seleccionar tu talla. S: talla pequeña. M: talla mediana. L: talla grande. XL: talla extra grande. Recomendamos revisar las medidas específicas de cada prenda antes de realizar la compra.
- **Imágenes:**
  - `pack/imagenes/logo-tee-principal.jpg` — Camiseta negra DISTRICT Logo Tee vista frontal
  - `pack/imagenes/logo-tee-espalda.jpg` — Vista posterior de la camiseta negra DISTRICT
  - `pack/imagenes/logo-tee-detalle.jpg` — Detalle del logotipo DISTRICT en la camiseta
  - `pack/imagenes/logo-tee-modelo.jpg` — Modelo masculino usando la camiseta DISTRICT
  - `pack/imagenes/logo-tee-lateral.jpg` — Vista lateral de la camiseta oversized DISTRICT
- **Botones:** Agregar al carrito → añade producto, talla y cantidad al carrito y permite continuar comprando o ir a `/carrito`
- **Disposición:** celular: fotografías en la parte superior, miniaturas debajo de la fotografía principal, nombre y precio del producto, descripción, selector de tallas, cantidad, botón `Agregar al carrito` e información adicional en desplegables / computadora: diseño de 2 columnas; a la izquierda, columna vertical de 4 miniaturas junto a una imagen principal grande; a la derecha, título `Playera Logo Tee`, precio `$38.00`, estrellas y `(4.8)`, descripción, selector de tallas `S M L XL` apilado horizontalmente, botón `Agregar al carrito` y debajo 3 filas desplegables (`DESCRIPCIÓN`, `ENVÍOS Y DEVOLUCIONES`, `GUÍA DE TALLAS`).
- **Referencia aplicada:** `2b` (Carhartt WIP: presentación de productos con fotografías, información y opciones de compra)

## 10. Contacto y pie de página
| Campo | Decisión |
| --- | --- |
| Correo | `contact@districtwear.com` (propuesto de ejemplo; pendiente de registrar) |
| Redes (nombre → enlace) | Instagram (@district.wear) → POR DEFINIR · TikTok (@district.wear) → POR DEFINIR · YouTube (DISTRICT Official) → POR DEFINIR · Spotify (DISTRICT) → POR DEFINIR |
| Texto del pie | © 2026 DISTRICT. Todos los derechos reservados. |