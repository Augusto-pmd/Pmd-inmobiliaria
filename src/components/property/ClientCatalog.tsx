"use client";

import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import type { Currency, Operation, Property, PropertyType } from "@/lib/types";
import { OPERATIONS_LIST, PROPERTY_TYPES_LIST } from "@/lib/constants";
import { PropertyGrid } from "./PropertyGrid";
import { Pagination } from "./Pagination";
import { SortSelect } from "./SortSelect";

const PER_PAGE = 12;

/**
 * Catálogo con filtrado/orden/paginación del lado del cliente.
 * Se usa en el build estático (GitHub Pages), donde no hay servidor que
 * filtre por searchParams: recibe TODAS las propiedades y las filtra en el
 * navegador a partir de la URL. El comportamiento visible es idéntico al
 * catálogo dinámico.
 */
export function ClientCatalog({
  allProperties,
}: {
  allProperties: Property[];
}) {
  const sp = useSearchParams();

  const { items, total, page, totalPages } = useMemo(() => {
    const operation = sp.get("operation");
    const type = sp.get("type");
    const neighborhood = sp.get("neighborhood")?.toLowerCase();
    const q = sp.get("q")?.toLowerCase();
    const currency = sp.get("currency");
    const minPrice = Number(sp.get("minPrice")) || undefined;
    const maxPrice = Number(sp.get("maxPrice")) || undefined;
    const bedrooms = Number(sp.get("bedrooms")) || undefined;
    const sort = sp.get("sort") ?? "recent";
    const pageParam = Math.max(1, Number(sp.get("page")) || 1);

    let result = allProperties.filter((p) => {
      if (
        operation &&
        OPERATIONS_LIST.includes(operation as Operation) &&
        p.operation !== operation
      )
        return false;
      if (
        type &&
        PROPERTY_TYPES_LIST.includes(type as PropertyType) &&
        p.type !== type
      )
        return false;
      if (neighborhood && !p.neighborhood.toLowerCase().includes(neighborhood))
        return false;
      if (currency && (currency === "USD" || currency === "ARS")) {
        if (p.currency !== (currency as Currency)) return false;
      }
      if (minPrice && p.price < minPrice) return false;
      if (maxPrice && p.price > maxPrice) return false;
      if (bedrooms && (p.bedrooms ?? 0) < bedrooms) return false;
      if (q) {
        const haystack =
          `${p.title} ${p.description} ${p.neighborhood} ${p.city} ${p.address}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    result = [...result].sort((a, b) => {
      switch (sort) {
        case "price_asc":
          return a.price - b.price;
        case "price_desc":
          return b.price - a.price;
        case "area_desc":
          return (b.totalArea ?? 0) - (a.totalArea ?? 0);
        default:
          return (
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
      }
    });

    const totalCount = result.length;
    const pages = Math.max(1, Math.ceil(totalCount / PER_PAGE));
    const current = Math.min(pageParam, pages);
    const slice = result.slice(
      (current - 1) * PER_PAGE,
      current * PER_PAGE,
    );

    return {
      items: slice,
      total: totalCount,
      page: current,
      totalPages: pages,
    };
  }, [sp, allProperties]);

  const resultLabel =
    total === 1 ? "1 propiedad" : `${total.toLocaleString("es-AR")} propiedades`;

  return (
    <div className="min-w-0">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-ink-500">
          Mostrando{" "}
          <span className="font-semibold text-ink-800">{items.length}</span> de{" "}
          {resultLabel}
        </p>
        <SortSelect />
      </div>

      <PropertyGrid items={items} />

      {totalPages > 1 && (
        <div className="mt-10">
          <Pagination page={page} totalPages={totalPages} />
        </div>
      )}
    </div>
  );
}
