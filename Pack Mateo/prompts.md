# Prompts

## Prompt 01 · Global · Identidad
**Tarea:** Configurar la paleta de 7 colores, las tipografías locales con `@font-face` desde `pack/fuentes/`, la forma (`8px`, `1px`, `none`, `max-w-7xl`) y la animación `sutil`.
**Datos:** brief, secciones 3, 4, 5 y 6.
**Pega estos archivos (versión actual, con su ruta):**
- `src/styles/global.css`
- `src/components/ui/Contenedor.astro`
- `src/datos/sitio.ts`
**Devuélveme completos:**
- `src/styles/global.css` (REEMPLAZA)
- `src/components/ui/Contenedor.astro` (REEMPLAZA)
- `src/datos/sitio.ts` (REEMPLAZA)
**Borrar:** nada
**Terminado cuando:**
- Se aplican exactamente los 7 hex de color (`#FFFFFF`, `#C8D1D9`, `#000000`, `#0644FB`, `#7636DE`, `#FD4703`, `#BEF436`) definidos en el brief.
- Las fuentes locales `pack/fuentes/Titulos.ttf` (Outfit) y `pack/fuentes/Textos.ttf` (Inconsolata) cargan con `@font-face` sin enlaces externos.
- El ancho máximo es `max-w-7xl`, esquinas `8px`, borde `1px`, sombra `none` y animación `sutil`.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 02 · Global · Marco
**Tarea:** Cargar los datos de DISTRICT, configurar el menú `desplegable` con encabezado fijo, crear las páginas vacías del mapa del sitio con sus títulos de pestaña y limpiar Inicio.
**Datos:** brief, secciones 1, 7, 8 y 10.
**Pega estos archivos (versión actual, con su ruta):**
- `src/datos/sitio.ts`
- `src/pages/index.astro`
**Devuélveme completos:**
- `src/datos/sitio.ts` (REEMPLAZA)
- `src/pages/index.astro` (REEMPLAZA)
- `src/pages/tienda.astro` (NUEVO)
- `src/pages/nuevas-colecciones.astro` (NUEVO)
- `src/pages/sobre-district.astro` (NUEVO)
- `src/pages/contacto.astro` (NUEVO)
- `src/pages/carrito.astro` (NUEVO)
- `src/pages/producto/playera-logo-tee.astro` (NUEVO)
**Borrar:**
- `src/components/inicio/Portada.astro`
- `src/components/inicio/Comprobacion.astro`
- `src/components/inicio/Pasos.astro`
**Terminado cuando:**
- El encabezado fijo muestra `DISTRICT®`, las categorías del menú (`Inicio`, `Tienda`, `Nuevas colecciones`, `Sobre District`, `Contacto`, `Carrito`) y botón desplegable en celular.
- Cada página nueva carga su título de pestaña definido en el mapa del brief y la página Inicio queda sin las secciones de ejemplo.
- El pie de página muestra `© 2026 DISTRICT. Todos los derechos reservados.` y los datos configurados.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 03 · Inicio · Portada
**Tarea:** Crear la sección Portada de Inicio con el título principal `<h1>`, la fotografía editorial y el botón hacia `/nuevas-colecciones`.
**Datos:** brief, sección 9, Página Inicio, Sección Portada.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/index.astro`
**Devuélveme completos:**
- `src/components/inicio/Portada.astro` (NUEVO)
- `src/pages/index.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: fotografía a pantalla completa o adaptada al ancho del dispositivo, título `OWN YOUR DISTRICT` sobre la imagen, botón `Explorar colección` debajo e indicador `01 — 03` en la parte inferior, organizados verticalmente / computadora: bloque de ancho completo con fotografía oscura de fondo, título `OWN YOUR DISTRICT.` grande a la izquierda en blanco, botón debajo del título, indicador `01 — 03` abajo a la izquierda y flechas `← →` abajo a la derecha.
**Referencia:** `1a` (Stüssy: fotografías editoriales de estilo urbano que transmiten la identidad de la marca).
**Terminado cuando:**
- Se muestra el único `<h1>` (`OWN YOUR DISTRICT.`), la imagen `portada-district.jpg` con su `alt` y el botón `Explorar colección →` navegando a `/nuevas-colecciones`.
- Los controles `01 — 03` y flechas `← →` se ven sin solaparse en celular y computadora.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 04 · Inicio · Categorías
**Tarea:** Crear la sección Categorías de Inicio con las 4 tarjetas (`Playeras`, `Hoodies`, `Pantalones`, `Accesorios`) y el enlace `Ver todo →` hacia `/tienda`.
**Datos:** brief, sección 9, Página Inicio, Sección Categorias.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/index.astro`
**Devuélveme completos:**
- `src/components/inicio/Categorias.astro` (NUEVO)
- `src/pages/index.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: cuadrícula de dos columnas, con fotografía, nombre de categoría y descripción breve debajo de cada imagen / computadora: fila superior con el título `Categorías` a la izquierda y el enlace `Ver todo →` a la derecha; debajo, 4 columnas iguales con tarjetas cuadradas, imagen centrada en cada tarjeta y nombre de la categoría con su descripción breve debajo de cada imagen.
**Referencia:** ninguna
**Terminado cuando:**
- Se muestran las 4 categorías con sus fotografías (`playera.jpg`, `hoodie.jpg`, `pantalon.jpg`, `gorra.jpg`), textos `alt` y descripciones exactas.
- En celular se ve en cuadrícula de 2 columnas y en computadora en 4 columnas iguales, con `Ver todo →` hacia `/tienda`.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 05 · Inicio · Sobre District
**Tarea:** Crear la sección `SobreDistrict` en Inicio con el bloque de marca y la fotografía de campaña hacia `/sobre-district`.
**Datos:** brief, sección 9, Página Inicio, Sección SobreDistrict.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/index.astro`
**Devuélveme completos:**
- `src/components/inicio/SobreDistrict.astro` (NUEVO)
- `src/pages/index.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: primero el bloque morado con el texto y el botón, y debajo la fotografía ocupando todo el ancho disponible / computadora: bloque dividido en 2 columnas (50/50); columna izquierda con fondo morado, título `DISTRICT®`, texto `Más que ropa, una actitud.` y enlace `Conoce más →`; columna derecha con fotografía a sangre completa.
**Referencia:** ninguna
**Terminado cuando:**
- Aparece el bloque con `DISTRICT®`, el texto `Más que ropa, una actitud.` y el enlace `Conoce más →` hacia `/sobre-district`.
- Carga la imagen `campana-district.jpg` con su `alt` completo y buena legibilidad en celular y computadora.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 06 · Tienda · Catálogo
**Tarea:** Crear la sección Catálogo en `/tienda` con el `<h1>` `SHOP ALL`, categorías, filtros, ordenamiento y los 4 productos destacados.
**Datos:** brief, sección 9, Página Tienda, Sección Catalogo.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/tienda.astro`
**Devuélveme completos:**
- `src/components/tienda/Catalogo.astro` (NUEVO)
- `src/pages/tienda.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: filtros en un botón desplegable y productos en una cuadrícula de dos columnas / computadora: filtros en una columna lateral izquierda y productos en una cuadrícula de cuatro columnas.
**Referencia:** `1b` (Stüssy: catálogo visual con fotografías de productos y navegación sencilla) y `2a` (Carhartt WIP: organización clara de categorías y filtros para encontrar prendas).
**Terminado cuando:**
- Se muestra el `<h1>` `SHOP ALL`, las categorías (`1. Ropa`, `2. Accesorios`, `3. Lifestyle`), los filtros, el selector de orden y los 4 productos con precios y fotos con `alt`.
- Los botones `Ver producto` navegan a `/producto/playera-logo-tee` y `Agregar al carrito` funciona hacia el carrito.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 07 · Nuevas Colecciones · Colecciones
**Tarea:** Crear la sección Colecciones en `/nuevas-colecciones` con el `<h1>` `NEW ARRIVALS` y los 3 bloques de colección hacia `/tienda`.
**Datos:** brief, sección 9, Página Nuevas Colecciones, Sección Colecciones.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/nuevas-colecciones.astro`
**Devuélveme completos:**
- `src/components/nuevas-colecciones/Colecciones.astro` (NUEVO)
- `src/pages/nuevas-colecciones.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: tarjetas apiladas verticalmente, con fotografías, títulos y botones / computadora: tres bloques visuales grandes, uno por colección.
**Referencia:** ninguna
**Terminado cuando:**
- Se muestran el `<h1>` `NEW ARRIVALS` y las 3 colecciones (`1. OTOÑO / INVIERNO`, `2. PRIMAVERA / VERANO`, `3. EDICIONES ESPECIALES`) con sus textos exactos.
- Cargan las 3 fotos (`otono-invierno.jpg`, `primavera-verano.jpg`, `ediciones-especiales.jpg`) con `alt` y los botones llevan al catálogo en `/tienda`.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 08 · Sobre District · Historia y valores
**Tarea:** Crear la sección `HistoriaValores` en `/sobre-district` con el `<h1>` `MORE THAN A BRAND.`, historia, valores, comunidad e imágenes.
**Datos:** brief, sección 9, Página Sobre District, Sección HistoriaValores.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/sobre-district.astro`
**Devuélveme completos:**
- `src/components/sobre-district/HistoriaValores.astro` (NUEVO)
- `src/pages/sobre-district.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: título, texto, imagen y valores organizados verticalmente / computadora: texto e imagen en dos columnas, con una sección inferior dedicada a los valores y la comunidad.
**Referencia:** ninguna
**Terminado cuando:**
- Se muestran el `<h1>` `MORE THAN A BRAND.`, la historia, los 3 valores (`Autenticidad`, `Libertad`, `Actitud`), la comunidad y el cierre `OWN YOUR DISTRICT.`.
- Las 3 fotos (`historia-district.jpg`, `valores-district.jpg`, `comunidad-district.jpg`) tienen `alt` y el botón `EXPLORAR COLECCIÓN` lleva a `/tienda`.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 09 · Contacto · Atención al cliente
**Tarea:** Crear la sección `AtencionCliente` en `/contacto` con el `<h1>` `CONTÁCTANOS.`, preguntas frecuentes y formulario de atención.
**Datos:** brief, sección 9, Página Contacto, Sección AtencionCliente.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/contacto.astro`
**Devuélveme completos:**
- `src/components/contacto/AtencionCliente.astro` (NUEVO)
- `src/pages/contacto.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: título, texto, preguntas frecuentes y formulario apilados verticalmente / computadora: formulario a la izquierda e información de atención al cliente a la derecha.
**Referencia:** ninguna
**Terminado cuando:**
- Se muestran el `<h1>` `CONTÁCTANOS.`, las 4 preguntas frecuentes con sus respuestas exactas y el formulario (`Nombre completo.`, `Correo electrónico.`, `Asunto.`, `Mensaje.`, botón `ENVIAR MENSAJE`).
- No hay imágenes ni enlaces rotos, y el formulario tiene etiquetas accesibles.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 10 · Carrito · Resumen de compra
**Tarea:** Crear la sección `ResumenCompra` en `/carrito` con el `<h1>` `YOUR BAG – Resumen de compra.`, los artículos de ejemplo, totales y botones.
**Datos:** brief, sección 9, Página Carrito, Sección ResumenCompra.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/carrito.astro`
**Devuélveme completos:**
- `src/components/carrito/ResumenCompra.astro` (NUEVO)
- `src/pages/carrito.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: título `YOUR BAG`, productos en tarjetas verticales con fotografía pequeña a la izquierda, nombre, talla y precio a la derecha, controles de cantidad, opción para eliminar, resumen debajo, total destacado, botón `Proceder al pago` a lo ancho y enlace `Seguir comprando` debajo / computadora: lista vertical de artículos con miniatura a la izquierda, nombre, talla, selector `- 1 +`, precio e icono de eliminar a la derecha; debajo, filas de `Subtotal`, `Envío` y `Total`; debajo, botón `Proceder al pago →` y enlace centrado `Seguir comprando`.
**Referencia:** ninguna
**Terminado cuando:**
- Se muestran `Playera Logo Tee` (`Talla: M`, `$38.00`), `Hoodie Essential` (`Talla: L`, `$88.00`), `Subtotal` `$126.00`, `Envío` `Gratis` y `Total` `$126.00`.
- Las miniaturas (`miniatura-playera.jpg`, `miniatura-hoodie.jpg`) cargan con `alt` y `Seguir comprando` navega a `/tienda`.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 11 · Producto · Detalle del producto
**Tarea:** Crear la sección `ProductoDetalle` en `/producto/playera-logo-tee` con el `<h1>` `Playera Logo Tee`, galería, tallas, botón de carrito y los 3 desplegables.
**Datos:** brief, sección 9, Página Producto, Sección ProductoDetalle.
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/producto/playera-logo-tee.astro`
**Devuélveme completos:**
- `src/components/producto/ProductoDetalle.astro` (NUEVO)
- `src/pages/producto/playera-logo-tee.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: fotografías arriba, miniaturas debajo de la foto principal, nombre y precio, descripción, selector de tallas, cantidad, botón `Agregar al carrito` e información adicional en desplegables / computadora: 2 columnas; a la izquierda, 4 miniaturas verticales junto a la imagen principal; a la derecha, título `Playera Logo Tee`, precio `$38.00`, estrellas y `(4.8)`, descripción, tallas `S M L XL` horizontales, botón `Agregar al carrito` y debajo los 3 desplegables (`DESCRIPCIÓN`, `ENVÍOS Y DEVOLUCIONES`, `GUÍA DE TALLAS`).
**Referencia:** `2b` (Carhartt WIP: presentación de productos con fotografías, información y opciones de compra).
**Terminado cuando:**
- Se muestran las 5 fotografías de `logo-tee-*.jpg` con `alt`, precio `$38.00`, valoración `(4.8)`, tallas `S`, `M`, `L`, `XL` y el botón `Agregar al carrito`.
- Los 3 desplegables (`DESCRIPCIÓN`, `ENVÍOS Y DEVOLUCIONES`, `GUÍA DE TALLAS`) abren y cierran correctamente con sus textos exactos.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 12 · Global · Revisión final
**Tarea:** Revisar todas las páginas y sus secciones a 360, 768 y 1280 px, comprobar `alt`, enlaces y botones, y corregir solo errores.
**Datos:** brief completo (secciones 1 a 10).
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/index.astro` y `Portada.astro`, `Categorias.astro`, `SobreDistrict.astro`
- `src/pages/tienda.astro` y `Catalogo.astro`
- `src/pages/nuevas-colecciones.astro` y `Colecciones.astro`
- `src/pages/sobre-district.astro` y `HistoriaValores.astro`
- `src/pages/contacto.astro` y `AtencionCliente.astro`
- `src/pages/carrito.astro` y `ResumenCompra.astro`
- `src/pages/producto/playera-logo-tee.astro` y `ProductoDetalle.astro`
**Devuélveme completos:**
- Solo los archivos que necesiten corrección, marcados como `(REEMPLAZA)`
**Borrar:** nada
**Terminado cuando:**
- Todas las imágenes de las 7 páginas cargan con atributo `alt` válido.
- Todos los enlaces del menú, botones de compra/navegación y pie de página funcionan sin errores ni textos modificados.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.