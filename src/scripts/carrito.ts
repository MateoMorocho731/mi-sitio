export interface ItemCarrito {
  id: string;
  nombre: string;
  precio: number;
  talla: string;
  cantidad: number;
  imagenSrc: string;
  alt: string;
}

const CLAVE_STORAGE = "district_carrito_v1";

export function leerCarrito(iniciales: ItemCarrito[] = []): ItemCarrito[] {
  try {
    const guardado = localStorage.getItem(CLAVE_STORAGE);
    if (guardado === null) {
      if (iniciales.length > 0) {
        localStorage.setItem(CLAVE_STORAGE, JSON.stringify(iniciales));
      }
      return iniciales;
    }
    const parsed = JSON.parse(guardado);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function guardarCarrito(items: ItemCarrito[]): void {
  localStorage.setItem(CLAVE_STORAGE, JSON.stringify(items));
  window.dispatchEvent(new CustomEvent("district:carrito"));
}

export function agregarAlCarrito(nuevo: ItemCarrito): void {
  const actual = leerCarrito();
  const indice = actual.findIndex(
    (item) => item.id === nuevo.id && item.talla === nuevo.talla
  );

  if (indice >= 0) {
    actual[indice].cantidad += nuevo.cantidad;
  } else {
    actual.push({ ...nuevo });
  }

  guardarCarrito(actual);
}

export function contarArticulos(): number {
  return leerCarrito().reduce((acc, item) => acc + item.cantidad, 0);
}
