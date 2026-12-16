# Cambios y archivos nuevos — DISTRICT®

Registro de los archivos nuevos creados fuera de la plantilla base para construir el sitio completo y funcional de **DISTRICT**.

## Datos y scripts nuevos
- `src/datos/productos.ts` — Catálogo de productos con precios, categorías, tallas y colecciones.
- `src/scripts/carrito.ts` — Lógica del carrito persistente en `localStorage` y contador en vivo.

## Páginas nuevas (`src/pages/`)
- `src/pages/tienda.astro` — Página de catálogo (`/tienda`).
- `src/pages/nuevas-colecciones.astro` — Página de nuevas colecciones (`/nuevas-colecciones`).
- `src/pages/sobre-district.astro` — Página de historia, valores y comunidad (`/sobre-district`).
- `src/pages/contacto.astro` — Página de contacto y preguntas frecuentes (`/contacto`).
- `src/pages/carrito.astro` — Página de carrito y finalizar compra (`/carrito`).
- `src/pages/producto/playera-logo-tee.astro` — Página individual de producto (`/producto/playera-logo-tee`).

## Componentes nuevos (`src/components/`)
- `src/components/Categorias.astro` — Sección de categorías en Inicio con enlace filtrado a `/tienda`.
- `src/components/SobreDistrict.astro` — Bloque destacado de marca en Inicio.
- `src/components/Catalogo.astro` — Catálogo interactivo con filtros, ordenamiento, precios y botón de agregar al carrito.
- `src/components/Colecciones.astro` — Bloques de colecciones de temporada hacia `/tienda`.
- `src/components/HistoriaValores.astro` — Historia, valores y comunidad de DISTRICT.
- `src/components/AtencionCliente.astro` — Formulario funcional y preguntas frecuentes desplegables.
- `src/components/ResumenCompra.astro` — Carrito interactivo con cantidades, eliminación, totales y checkout integrado.
- `src/components/ProductoDetalle.astro` — Galería, tallas, cantidad, agregar al carrito y desplegables del producto.
