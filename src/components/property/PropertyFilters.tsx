"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  NEIGHBORHOODS,
  OPERATIONS_LIST,
  PROPERTY_TYPES_LIST,
} from "@/lib/constants";
import { operationLabel, propertyTypeLabel } from "@/lib/utils";
import type { Operation, PropertyType } from "@/lib/types";
import { Button } from "../ui/Button";
import { Input, Label, Select } from "../ui/Field";
import { ChevronDownIcon, SearchIcon } from "../icons";

// Opciones de dormitorios (filtro "X o más").
const BEDROOM_OPTIONS = [1, 2, 3, 4] as const;

/**
 * Panel de filtros del catálogo. Lee los valores iniciales del querystring,
 * mantiene estado local controlado y, al aplicar, reescribe la URL para que
 * la página (server component) vuelva a consultar las propiedades.
 */
export function PropertyFilters({ className }: { className?: string }) {
  const router = useRouter();
  const params = useSearchParams();

  // Estado inicial tomado de la URL.
  const [operation, setOperation] = useState(params.get("operation") ?? "");
  const [type, setType] = useState(params.get("type") ?? "");
  const [neighborhood, setNeighborhood] = useState(
    params.get("neighborhood") ?? ""
  );
  const [bedrooms, setBedrooms] = useState(params.get("bedrooms") ?? "");
  const [minPrice, setMinPrice] = useState(params.get("minPrice") ?? "");
  const [maxPrice, setMaxPrice] = useState(params.get("maxPrice") ?? "");
  const [currency, setCurrency] = useState(params.get("currency") ?? "");
  const [q, setQ] = useState(params.get("q") ?? "");

  // Estado de apertura del panel en mobile.
  const [open, setOpen] = useState(false);

  function buildQuery() {
    const next = new URLSearchParams();
    if (operation) next.set("operation", operation);
    if (type) next.set("type", type);
    if (neighborhood) next.set("neighborhood", neighborhood);
    if (bedrooms) next.set("bedrooms", bedrooms);
    if (minPrice) next.set("minPrice", minPrice);
    if (maxPrice) next.set("maxPrice", maxPrice);
    if (currency) next.set("currency", currency);
    if (q.trim()) next.set("q", q.trim());

    // Preservar el orden actual si existe; siempre volvemos a página 1.
    const sort = params.get("sort");
    if (sort) next.set("sort", sort);

    return next.toString();
  }

  function handleApply(event: React.FormEvent) {
    event.preventDefault();
    const query = buildQuery();
    router.push(query ? `/propiedades?${query}` : "/propiedades");
    setOpen(false);
  }

  function handleClear() {
    setOperation("");
    setType("");
    setNeighborhood("");
    setBedrooms("");
    setMinPrice("");
    setMaxPrice("");
    setCurrency("");
    setQ("");
    router.push("/propiedades");
    setOpen(false);
  }

  return (
    <div className={className}>
      {/* Disparador colapsable solo en mobile */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="mb-4 flex w-full items-center justify-between rounded-lg border border-ink-200 bg-white px-4 py-3 text-sm font-semibold text-ink-800 shadow-card lg:hidden"
      >
        <span className="flex items-center gap-2">
          <SearchIcon className="size-4 text-brand-500" />
          Filtros de búsqueda
        </span>
        <ChevronDownIcon
          className={`size-4 text-ink-400 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <form
        onSubmit={handleApply}
        className={`${
          open ? "block" : "hidden"
        } space-y-5 rounded-xl border border-ink-100 bg-white p-5 shadow-card lg:block`}
      >
        <div>
          <Label htmlFor="filter-q">Búsqueda</Label>
          <Input
            id="filter-q"
            type="search"
            placeholder="Barrio, dirección, palabra clave…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>

        <div>
          <Label htmlFor="filter-operation">Operación</Label>
          <Select
            id="filter-operation"
            value={operation}
            onChange={(e) => setOperation(e.target.value)}
          >
            <option value="">Todas</option>
            {OPERATIONS_LIST.map((op) => (
              <option key={op} value={op}>
                {operationLabel(op as Operation)}
              </option>
            ))}
          </Select>
        </div>

        <div>
          <Label htmlFor="filter-type">Tipo</Label>
          <Select
            id="filter-type"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="">Todos</option>
            {PROPERTY_TYPES_LIST.map((t) => (
              <option key={t} value={t}>
                {propertyTypeLabel(t as PropertyType)}
              </option>
            ))}
          </Select>
        </div>

        <div>
          <Label htmlFor="filter-neighborhood">Barrio</Label>
          <Select
            id="filter-neighborhood"
            value={neighborhood}
            onChange={(e) => setNeighborhood(e.target.value)}
          >
            <option value="">Todos</option>
            {NEIGHBORHOODS.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </Select>
        </div>

        <div>
          <Label htmlFor="filter-bedrooms">Dormitorios</Label>
          <Select
            id="filter-bedrooms"
            value={bedrooms}
            onChange={(e) => setBedrooms(e.target.value)}
          >
            <option value="">Cualquiera</option>
            {BEDROOM_OPTIONS.map((b) => (
              <option key={b} value={b}>
                {b}+
              </option>
            ))}
          </Select>
        </div>

        <div>
          <Label>Precio</Label>
          <div className="grid grid-cols-2 gap-2">
            <Input
              type="number"
              inputMode="numeric"
              min={0}
              placeholder="Mínimo"
              aria-label="Precio mínimo"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
            />
            <Input
              type="number"
              inputMode="numeric"
              min={0}
              placeholder="Máximo"
              aria-label="Precio máximo"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
            />
          </div>
        </div>

        <div>
          <Label htmlFor="filter-currency">Moneda</Label>
          <Select
            id="filter-currency"
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
          >
            <option value="">Todas</option>
            <option value="USD">Dólares (USD)</option>
            <option value="ARS">Pesos (ARS)</option>
          </Select>
        </div>

        <div className="flex flex-col gap-2 pt-1">
          <Button type="submit" variant="primary" className="w-full">
            Aplicar filtros
          </Button>
          <Button
            type="button"
            variant="ghost"
            className="w-full"
            onClick={handleClear}
          >
            Limpiar
          </Button>
        </div>
      </form>
    </div>
  );
}
