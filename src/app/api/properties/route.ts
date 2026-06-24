// GET /api/properties — listado paginado con filtros desde searchParams.

import { NextRequest, NextResponse } from "next/server";
import { getProperties } from "@/lib/properties";
import type {
  Currency,
  Operation,
  PropertyFilters,
  PropertyType,
} from "@/lib/types";

// Los datos dependen de la query y la base, no cacheamos.
export const dynamic = "force-dynamic";

/** Devuelve el primer valor no vacío del query param, o undefined. */
function str(params: URLSearchParams, key: string): string | undefined {
  const value = params.get(key);
  return value && value.trim() !== "" ? value.trim() : undefined;
}

/** Parsea un query param numérico, ignorando vacíos o no numéricos. */
function num(params: URLSearchParams, key: string): number | undefined {
  const raw = str(params, key);
  if (raw === undefined) return undefined;
  const n = Number(raw);
  return Number.isFinite(n) ? n : undefined;
}

export async function GET(request: NextRequest) {
  try {
    const params = request.nextUrl.searchParams;

    const filters: PropertyFilters = {
      operation: str(params, "operation") as Operation | undefined,
      type: str(params, "type") as PropertyType | undefined,
      neighborhood: str(params, "neighborhood"),
      city: str(params, "city"),
      currency: str(params, "currency") as Currency | undefined,
      minPrice: num(params, "minPrice"),
      maxPrice: num(params, "maxPrice"),
      bedrooms: num(params, "bedrooms"),
      bathrooms: num(params, "bathrooms"),
      minArea: num(params, "minArea"),
      q: str(params, "q"),
      sort: str(params, "sort") as PropertyFilters["sort"],
      page: num(params, "page"),
      perPage: num(params, "perPage"),
    };

    const result = await getProperties(filters);
    return NextResponse.json(result);
  } catch (error) {
    console.error("[GET /api/properties]", error);
    return NextResponse.json(
      { error: "No se pudieron obtener las propiedades." },
      { status: 500 },
    );
  }
}
