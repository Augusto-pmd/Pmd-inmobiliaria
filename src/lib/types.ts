// Tipos de dominio del sitio. Reflejan el schema de Prisma pero con los
// campos JSON ya parseados (images, amenities) para consumo en la UI.

export type Operation = "VENTA" | "ALQUILER" | "ALQUILER_TEMPORAL";

export type PropertyType =
  | "CASA"
  | "DEPARTAMENTO"
  | "PH"
  | "TERRENO"
  | "LOCAL"
  | "OFICINA"
  | "GALPON"
  | "CAMPO"
  | "COCHERA";

export type PropertyStatus = "DISPONIBLE" | "RESERVADA" | "VENDIDA" | "ALQUILADA";

export type Currency = "USD" | "ARS";

export interface PropertyImage {
  url: string;
  alt: string;
}

export interface Agent {
  id: string;
  name: string;
  email: string;
  phone: string;
  whatsapp?: string | null;
  photo?: string | null;
  role: string;
  bio?: string | null;
}

export interface Property {
  id: string;
  slug: string;
  title: string;
  description: string;
  type: PropertyType;
  operation: Operation;
  status: PropertyStatus;
  featured: boolean;
  price: number;
  currency: Currency;
  expenses?: number | null;
  address: string;
  neighborhood: string;
  city: string;
  province: string;
  zipCode?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  bedrooms?: number | null;
  bathrooms?: number | null;
  garages?: number | null;
  coveredArea?: number | null;
  totalArea?: number | null;
  rooms?: number | null;
  yearBuilt?: number | null;
  orientation?: string | null;
  amenities: string[];
  images: PropertyImage[];
  agent?: Agent | null;
  createdAt: string;
}

// Filtros para la búsqueda de propiedades
export interface PropertyFilters {
  operation?: Operation;
  type?: PropertyType;
  neighborhood?: string;
  city?: string;
  minPrice?: number;
  maxPrice?: number;
  currency?: Currency;
  bedrooms?: number;
  bathrooms?: number;
  minArea?: number;
  q?: string;
  sort?: "recent" | "price_asc" | "price_desc" | "area_desc";
  page?: number;
  perPage?: number;
}

export interface PaginatedProperties {
  items: Property[];
  total: number;
  page: number;
  perPage: number;
  totalPages: number;
}
