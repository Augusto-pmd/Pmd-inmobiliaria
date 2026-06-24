import type { Property } from "@/lib/types";
import { cn } from "@/lib/utils";
import { PropertyCard } from "./PropertyCard";
import { SearchIcon } from "../icons";

/**
 * Grilla responsive de propiedades. Componente presentacional: recibe los
 * items ya resueltos. Si no hay resultados, muestra un estado vacío amable.
 */
export function PropertyGrid({
  items,
  className,
}: {
  items: Property[];
  className?: string;
}) {
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-ink-200 bg-white px-6 py-20 text-center">
        <span className="flex size-14 items-center justify-center rounded-full bg-brand-50 text-brand-500">
          <SearchIcon className="size-7" />
        </span>
        <h3 className="mt-5 font-display text-xl font-bold text-ink-900">
          No encontramos propiedades con esos criterios
        </h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-500">
          Probá ajustando o limpiando los filtros para ver más resultados.
          También podés buscar por otro barrio o tipo de propiedad.
        </p>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3",
        className
      )}
    >
      {items.map((property) => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  );
}
