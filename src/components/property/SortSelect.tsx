"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Select } from "../ui/Field";

// Opciones de orden con sus etiquetas en español.
const SORT_OPTIONS = [
  { value: "recent", label: "Más recientes" },
  { value: "price_asc", label: "Precio: menor a mayor" },
  { value: "price_desc", label: "Precio: mayor a menor" },
  { value: "area_desc", label: "Mayor superficie" },
] as const;

/**
 * Selector de orden. Actualiza el param `sort` preservando el resto de los
 * filtros y resetea la paginación a la página 1.
 */
export function SortSelect() {
  const router = useRouter();
  const params = useSearchParams();
  const current = params.get("sort") ?? "recent";

  function handleChange(event: React.ChangeEvent<HTMLSelectElement>) {
    const next = new URLSearchParams(params.toString());
    next.set("sort", event.target.value);
    next.delete("page"); // volver al inicio del listado
    router.push(`/propiedades?${next.toString()}`);
  }

  return (
    <div className="flex items-center gap-2">
      <label
        htmlFor="sort-select"
        className="hidden text-sm font-medium text-ink-500 sm:block"
      >
        Ordenar por
      </label>
      <Select
        id="sort-select"
        value={current}
        onChange={handleChange}
        className="h-10 w-full min-w-52 sm:w-auto"
      >
        {SORT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </Select>
    </div>
  );
}
