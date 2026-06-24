"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { NEIGHBORHOODS, PROPERTY_TYPES_LIST, OPERATIONS_LIST } from "@/lib/constants";
import { propertyTypeLabel, cn } from "@/lib/utils";
import { Label, Input, Select } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { SearchIcon } from "@/components/icons";

// Solo Venta y Alquiler en el buscador rápido del home.
const QUICK_OPERATIONS: Array<{ value: string; label: string }> = [
  { value: "VENTA", label: "Comprar" },
  { value: "ALQUILER", label: "Alquilar" },
];

export default function QuickSearch() {
  const router = useRouter();

  const [operation, setOperation] = useState<string>(OPERATIONS_LIST[0]);
  const [type, setType] = useState<string>("");
  const [neighborhood, setNeighborhood] = useState<string>("");
  const [q, setQ] = useState<string>("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const params = new URLSearchParams();
    if (operation) params.set("operation", operation);
    if (type) params.set("type", type);
    if (neighborhood) params.set("neighborhood", neighborhood);
    if (q.trim()) params.set("q", q.trim());

    router.push(`/propiedades?${params.toString()}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full rounded-2xl bg-white p-5 text-ink-900 shadow-elevated sm:p-6"
    >
      {/* Segmented control de operación */}
      <div className="mb-5 inline-flex rounded-full bg-ink-100 p-1">
        {QUICK_OPERATIONS.map((op) => {
          const active = operation === op.value;
          return (
            <button
              key={op.value}
              type="button"
              onClick={() => setOperation(op.value)}
              aria-pressed={active}
              className={cn(
                "rounded-full px-5 py-2 text-sm font-semibold transition-colors",
                active
                  ? "bg-brand-700 text-white shadow-card"
                  : "text-ink-600 hover:text-ink-900"
              )}
            >
              {op.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
        <div className="md:col-span-3">
          <Label htmlFor="qs-type">Tipo</Label>
          <Select
            id="qs-type"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="">Todos</option>
            {PROPERTY_TYPES_LIST.map((t) => (
              <option key={t} value={t}>
                {propertyTypeLabel(t)}
              </option>
            ))}
          </Select>
        </div>

        <div className="md:col-span-3">
          <Label htmlFor="qs-neighborhood">Barrio / Zona</Label>
          <Select
            id="qs-neighborhood"
            value={neighborhood}
            onChange={(e) => setNeighborhood(e.target.value)}
          >
            <option value="">Todas</option>
            {NEIGHBORHOODS.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </Select>
        </div>

        <div className="md:col-span-4">
          <Label htmlFor="qs-q">Palabra clave</Label>
          <Input
            id="qs-q"
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Ej: luminoso, balcón, cochera…"
          />
        </div>

        <div className="flex items-end md:col-span-2">
          <Button type="submit" variant="primary" size="lg" className="w-full">
            <SearchIcon className="h-5 w-5" />
            Buscar
          </Button>
        </div>
      </div>
    </form>
  );
}
