import type { ImageMetadata } from "astro";
import playeraImg from "../assets/playera.jpg";
import hoodieImg from "../assets/hoodie.jpg";
import pantalonImg from "../assets/pantalon.jpg";
import gorraImg from "../assets/gorra.jpg";

export interface Producto {
  id: string;
  nombre: string;
  precio: number;
  categoria: "Ropa" | "Accesorios" | "Lifestyle";
  subcategoria: "Playeras" | "Hoodies" | "Pantalones" | "Accesorios";
  colecciones: string[];
  descripcionCorta: string;
  descripcionLarga: string;
  tallas: string[];
  imagen: ImageMetadata;
  alt: string;
  reciente: number;
  vendido: number;
}

export const PRODUCTOS: Producto[] = [
  {
    id: "playera-logo-tee",
    nombre: "DISTRICT Logo Tee",
    precio: 38,
    categoria: "Ropa",
    subcategoria: "Playeras",
    colecciones: ["primavera-verano", "ediciones-especiales"],
    descripcionCorta: "Camiseta negra oversized con logotipo DISTRICT.",
    descripcionLarga: "Camiseta de algodón premium con logo DISTRICT. Corte oversized.",
    tallas: ["S", "M", "L", "XL"],
    imagen: playeraImg,
    alt: "Camiseta negra DISTRICT Logo Tee vista frontal",
    reciente: 1,
    vendido: 1,
  },
  {
    id: "hoodie-essential",
    nombre: "Hoodie Essential",
    precio: 88,
    categoria: "Ropa",
    subcategoria: "Hoodies",
    colecciones: ["otono-invierno", "ediciones-especiales"],
    descripcionCorta: "Sudadera negra de diseño minimalista y corte cómodo.",
    descripcionLarga:
      "Sudadera hoodie de diseño minimalista, corte relajado y tejido cómodo para el día a día.",
    tallas: ["S", "M", "L", "XL"],
    imagen: hoodieImg,
    alt: "Hoodie negro masculino con diseño urbano",
    reciente: 2,
    vendido: 2,
  },
  {
    id: "baggy-pants",
    nombre: "DISTRICT Baggy Pants",
    precio: 55,
    categoria: "Ropa",
    subcategoria: "Pantalones",
    colecciones: ["otono-invierno", "primavera-verano"],
    descripcionCorta: "Pantalón de estilo urbano con silueta holgada.",
    descripcionLarga:
      "Pantalón streetwear de corte holgado pensado para combinar comodidad y actitud urbana.",
    tallas: ["S", "M", "L", "XL"],
    imagen: pantalonImg,
    alt: "Pantalón negro de estilo streetwear",
    reciente: 3,
    vendido: 3,
  },
  {
    id: "district-cap",
    nombre: "DISTRICT Cap",
    precio: 25,
    categoria: "Accesorios",
    subcategoria: "Accesorios",
    colecciones: ["primavera-verano", "ediciones-especiales"],
    descripcionCorta: "Gorra negra con logotipo de la marca.",
    descripcionLarga: "Gorra negra urbana con logotipo DISTRICT y ajuste cómodo.",
    tallas: ["S", "M", "L", "XL"],
    imagen: gorraImg,
    alt: "Gorra negra con logotipo DISTRICT",
    reciente: 4,
    vendido: 4,
  },
];
