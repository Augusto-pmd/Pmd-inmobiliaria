import { prisma } from "./prisma";
import type {
  PaginatedProperties,
  Property,
  PropertyFilters,
  PropertyImage,
} from "./types";

// Mapea una fila de Prisma (con campos JSON serializados) al tipo de dominio.
type PrismaPropertyRow = {
  amenities: string;
  images: string;
  createdAt: Date;
  agent?: unknown;
  [key: string]: unknown;
};

function safeParse<T>(value: string, fallback: T): T {
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

export function mapProperty(row: PrismaPropertyRow): Property {
  const { amenities, images, createdAt, ...rest } = row;
  return {
    ...(rest as unknown as Omit<
      Property,
      "amenities" | "images" | "createdAt"
    >),
    amenities: safeParse<string[]>(amenities, []),
    images: safeParse<PropertyImage[]>(images, []),
    createdAt:
      createdAt instanceof Date ? createdAt.toISOString() : String(createdAt),
  };
}

const ORDER_BY: Record<
  NonNullable<PropertyFilters["sort"]>,
  Record<string, "asc" | "desc">
> = {
  recent: { createdAt: "desc" },
  price_asc: { price: "asc" },
  price_desc: { price: "desc" },
  area_desc: { totalArea: "desc" },
};

/** Construye el `where` de Prisma a partir de los filtros de la UI. */
function buildWhere(filters: PropertyFilters) {
  const where: Record<string, unknown> = {};

  if (filters.operation) where.operation = filters.operation;
  if (filters.type) where.type = filters.type;
  if (filters.currency) where.currency = filters.currency;
  if (filters.neighborhood)
    where.neighborhood = { contains: filters.neighborhood };
  if (filters.city) where.city = { contains: filters.city };
  if (filters.bedrooms) where.bedrooms = { gte: filters.bedrooms };
  if (filters.bathrooms) where.bathrooms = { gte: filters.bathrooms };
  if (filters.minArea) where.totalArea = { gte: filters.minArea };

  if (filters.minPrice || filters.maxPrice) {
    where.price = {
      ...(filters.minPrice ? { gte: filters.minPrice } : {}),
      ...(filters.maxPrice ? { lte: filters.maxPrice } : {}),
    };
  }

  if (filters.q) {
    const q = filters.q;
    where.OR = [
      { title: { contains: q } },
      { description: { contains: q } },
      { neighborhood: { contains: q } },
      { city: { contains: q } },
      { address: { contains: q } },
    ];
  }

  return where;
}

/** Lista paginada de propiedades con filtros y orden. */
export async function getProperties(
  filters: PropertyFilters = {}
): Promise<PaginatedProperties> {
  const page = Math.max(1, filters.page ?? 1);
  const perPage = Math.min(48, Math.max(1, filters.perPage ?? 12));
  const where = buildWhere(filters);
  const orderBy = ORDER_BY[filters.sort ?? "recent"];

  const [rows, total] = await Promise.all([
    prisma.property.findMany({
      where,
      orderBy,
      skip: (page - 1) * perPage,
      take: perPage,
      include: { agent: true },
    }),
    prisma.property.count({ where }),
  ]);

  return {
    items: rows.map((r) => mapProperty(r as unknown as PrismaPropertyRow)),
    total,
    page,
    perPage,
    totalPages: Math.max(1, Math.ceil(total / perPage)),
  };
}

/** Propiedades destacadas para la home. */
export async function getFeaturedProperties(limit = 6): Promise<Property[]> {
  const rows = await prisma.property.findMany({
    where: { featured: true, status: "DISPONIBLE" },
    orderBy: { createdAt: "desc" },
    take: limit,
    include: { agent: true },
  });
  return rows.map((r) => mapProperty(r as unknown as PrismaPropertyRow));
}

/** Una propiedad por slug. */
export async function getPropertyBySlug(
  slug: string
): Promise<Property | null> {
  const row = await prisma.property.findUnique({
    where: { slug },
    include: { agent: true },
  });
  return row ? mapProperty(row as unknown as PrismaPropertyRow) : null;
}

/** Propiedades similares (mismo tipo/operación, distinta a la actual). */
export async function getSimilarProperties(
  property: Property,
  limit = 3
): Promise<Property[]> {
  const rows = await prisma.property.findMany({
    where: {
      id: { not: property.id },
      operation: property.operation,
      type: property.type,
      status: "DISPONIBLE",
    },
    take: limit,
    include: { agent: true },
  });
  return rows.map((r) => mapProperty(r as unknown as PrismaPropertyRow));
}

/** Todos los slugs (para generateStaticParams). */
export async function getAllPropertySlugs(): Promise<string[]> {
  const rows = await prisma.property.findMany({ select: { slug: true } });
  return rows.map((r) => r.slug);
}
