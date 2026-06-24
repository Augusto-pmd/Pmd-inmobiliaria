import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type {
  Currency,
  Operation,
  PropertyType,
  PropertyStatus,
} from "./types";

/** Combina clases de Tailwind resolviendo conflictos. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Formatea un precio con su moneda. */
export function formatPrice(price: number, currency: Currency = "USD"): string {
  const symbol = currency === "USD" ? "US$" : "$";
  return `${symbol} ${new Intl.NumberFormat("es-AR").format(price)}`;
}

/** Formatea metros cuadrados. */
export function formatArea(m2?: number | null): string | null {
  if (!m2) return null;
  return `${new Intl.NumberFormat("es-AR").format(m2)} m²`;
}

/** Etiquetas legibles para tipos de propiedad. */
export const PROPERTY_TYPE_LABELS: Record<PropertyType, string> = {
  CASA: "Casa",
  DEPARTAMENTO: "Departamento",
  PH: "PH",
  TERRENO: "Terreno",
  LOCAL: "Local comercial",
  OFICINA: "Oficina",
  GALPON: "Galpón",
  CAMPO: "Campo",
  COCHERA: "Cochera",
};

/** Etiquetas legibles para operaciones. */
export const OPERATION_LABELS: Record<Operation, string> = {
  VENTA: "Venta",
  ALQUILER: "Alquiler",
  ALQUILER_TEMPORAL: "Alquiler temporal",
};

/** Etiquetas legibles para estados. */
export const STATUS_LABELS: Record<PropertyStatus, string> = {
  DISPONIBLE: "Disponible",
  RESERVADA: "Reservada",
  VENDIDA: "Vendida",
  ALQUILADA: "Alquilada",
};

export function propertyTypeLabel(type: PropertyType): string {
  return PROPERTY_TYPE_LABELS[type] ?? type;
}

export function operationLabel(op: Operation): string {
  return OPERATION_LABELS[op] ?? op;
}

/** Genera un slug URL-friendly a partir de un texto. */
export function slugify(text: string): string {
  return text
    .toString()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

/** Texto resumido para previews. */
export function truncate(text: string, max = 160): string {
  if (text.length <= max) return text;
  return text.slice(0, max).trimEnd() + "…";
}
