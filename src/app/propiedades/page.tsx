import type { Metadata } from "next";
import { Suspense } from "react";
import { getProperties } from "@/lib/properties";
import type {
  Currency,
  Operation,
  PropertyFilters as Filters,
  PropertyType,
} from "@/lib/types";
import {
  OPERATIONS_LIST,
  PROPERTY_TYPES_LIST,
} from "@/lib/constants";
import { PropertyFilters } from "@/components/property/PropertyFilters";
import { PropertyGrid } from "@/components/property/PropertyGrid";
import { Pagination } from "@/components/property/Pagination";
import { SortSelect } from "@/components/property/SortSelect";
import { ClientCatalog } from "@/components/property/ClientCatalog";
import { IS_STATIC_DEMO } from "@/lib/static";

export const metadata: Metadata = { title: "Propiedades" };

type SearchParams = Record<string, string | string[] | undefined>;

// Toma el primer valor si llega como array (?k=a&k=b).
function first(value: string | string[] | undefined): string | undefined {
  if (Array.isArray(value)) return value[0];
  return value;
}

function toInt(value: string | undefined): number | undefined {
  if (!value) return undefined;
  const n = Number.parseInt(value, 10);
  return Number.isFinite(n) ? n : undefined;
}

const SORT_VALUES: NonNullable<Filters["sort"]>[] = [
  "recent",
  "price_asc",
  "price_desc",
  "area_desc",
];

/** Convierte los searchParams crudos en filtros tipados para getProperties. */
function parseFilters(sp: SearchParams): Filters {
  const operation = first(sp.operation);
  const type = first(sp.type);
  const currency = first(sp.currency);
  const sort = first(sp.sort);

  return {
    operation: OPERATIONS_LIST.includes(operation as Operation)
      ? (operation as Operation)
      : undefined,
    type: PROPERTY_TYPES_LIST.includes(type as PropertyType)
      ? (type as PropertyType)
      : undefined,
    neighborhood: first(sp.neighborhood) || undefined,
    q: first(sp.q) || undefined,
    minPrice: toInt(first(sp.minPrice)),
    maxPrice: toInt(first(sp.maxPrice)),
    currency:
      currency === "USD" || currency === "ARS"
        ? (currency as Currency)
        : undefined,
    bedrooms: toInt(first(sp.bedrooms)),
    sort: SORT_VALUES.includes(sort as NonNullable<Filters["sort"]>)
      ? (sort as Filters["sort"])
      : undefined,
    page: Math.max(1, toInt(first(sp.page)) ?? 1),
  };
}

export default async function PropiedadesPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  // En modo demo estático (GitHub Pages) no hay servidor que filtre por
  // searchParams: traemos todas las propiedades y delegamos el filtrado al
  // cliente. Importante: NO accedemos a `searchParams` acá, para que la página
  // pueda exportarse como estática. En el despliegue dinámico se filtra en el
  // servidor (más eficiente).
  if (IS_STATIC_DEMO) {
    const all = await getProperties({ perPage: 1000 });
    return (
      <div className="container-site py-10 lg:py-14">
        <header className="mb-8 animate-fade-up">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-600">
            Catálogo
          </p>
          <h1 className="font-display text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
            Propiedades
          </h1>
          <p className="mt-2 text-sm text-ink-500">
            Explorá nuestra selección de propiedades.
          </p>
        </header>

        <div className="lg:grid lg:grid-cols-[280px_1fr] lg:gap-8">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <Suspense fallback={null}>
              <PropertyFilters />
            </Suspense>
          </aside>
          <Suspense fallback={null}>
            <ClientCatalog allProperties={all.items} />
          </Suspense>
        </div>
      </div>
    );
  }

  const sp = await searchParams;
  const filters = parseFilters(sp);
  const { items, total, page, totalPages } = await getProperties(filters);

  const resultLabel =
    total === 1 ? "1 propiedad" : `${total.toLocaleString("es-AR")} propiedades`;

  return (
    <div className="container-site py-10 lg:py-14">
      {/* Encabezado de página */}
      <header className="mb-8 animate-fade-up">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-600">
          Catálogo
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
          Propiedades
        </h1>
        <p className="mt-2 text-sm text-ink-500">
          {resultLabel} disponibles según tu búsqueda.
        </p>
      </header>

      <div className="lg:grid lg:grid-cols-[280px_1fr] lg:gap-8">
        {/* Filtros: arriba en mobile, sidebar sticky en desktop */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <Suspense fallback={null}>
            <PropertyFilters />
          </Suspense>
        </aside>

        {/* Contenido principal */}
        <div className="min-w-0">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-ink-500">
              Mostrando <span className="font-semibold text-ink-800">{items.length}</span>{" "}
              de {resultLabel}
            </p>
            <Suspense fallback={null}>
              <SortSelect />
            </Suspense>
          </div>

          <PropertyGrid items={items} />

          {totalPages > 1 && (
            <div className="mt-10">
              <Suspense fallback={null}>
                <Pagination page={page} totalPages={totalPages} />
              </Suspense>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
