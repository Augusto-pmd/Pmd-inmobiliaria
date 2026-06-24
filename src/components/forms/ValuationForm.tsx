"use client";

import { useState, type FormEvent } from "react";
import { PROPERTY_TYPES_LIST, OPERATIONS_LIST } from "@/lib/constants";
import { propertyTypeLabel, operationLabel } from "@/lib/utils";
import type { PropertyType, Operation } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { Label, Input, Textarea, Select } from "@/components/ui/Field";
import { CheckIcon } from "@/components/icons";
import { IS_STATIC_DEMO } from "@/lib/static";

type Status = "idle" | "loading" | "success" | "error";

interface ValuationFormProps {
  className?: string;
}

/**
 * Formulario de solicitud de tasación.
 * Envía POST /api/valuations con
 * {name,email,phone,propertyType,operation,address,neighborhood?,city?,message?}.
 */
export function ValuationForm({ className }: ValuationFormProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setError(null);

    // Modo demo estático: sin backend, confirmamos localmente.
    if (IS_STATIC_DEMO) {
      event.currentTarget.reset();
      setStatus("success");
      return;
    }

    const formData = new FormData(event.currentTarget);
    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      phone: String(formData.get("phone") ?? "").trim(),
      propertyType: String(formData.get("propertyType") ?? ""),
      operation: String(formData.get("operation") ?? ""),
      address: String(formData.get("address") ?? "").trim(),
      neighborhood: String(formData.get("neighborhood") ?? "").trim() || undefined,
      city: String(formData.get("city") ?? "").trim() || undefined,
      message: String(formData.get("message") ?? "").trim() || undefined,
    };

    try {
      const res = await fetch("/api/valuations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("No se pudo enviar la solicitud.");
      setStatus("success");
      event.currentTarget.reset();
    } catch {
      setStatus("error");
      setError("Ocurrió un error al enviar tu solicitud. Probá de nuevo.");
    }
  }

  if (status === "success") {
    return (
      <div className={className}>
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-emerald-100 bg-emerald-50 p-8 text-center">
          <span className="flex size-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <CheckIcon className="size-6" />
          </span>
          <div>
            <h3 className="font-display text-lg font-bold text-ink-900">
              ¡Solicitud de tasación recibida!
            </h3>
            <p className="mt-1 text-sm text-ink-500">
              Nuestro equipo analizará los datos de tu propiedad y te enviará
              una estimación de valor a la brevedad.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setStatus("idle")}
          >
            Solicitar otra tasación
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={className} noValidate>
      <div className="grid gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <Label htmlFor="val-name">Nombre y apellido</Label>
            <Input
              id="val-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              placeholder="Tu nombre"
            />
          </div>
          <div>
            <Label htmlFor="val-phone">Teléfono</Label>
            <Input
              id="val-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              placeholder="+54 11 ..."
            />
          </div>
        </div>

        <div>
          <Label htmlFor="val-email">Email</Label>
          <Input
            id="val-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="vos@email.com"
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <Label htmlFor="val-type">Tipo de propiedad</Label>
            <Select id="val-type" name="propertyType" required defaultValue="">
              <option value="" disabled>
                Elegí una opción
              </option>
              {PROPERTY_TYPES_LIST.map((type) => (
                <option key={type} value={type}>
                  {propertyTypeLabel(type as PropertyType)}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <Label htmlFor="val-operation">Operación</Label>
            <Select id="val-operation" name="operation" required defaultValue="">
              <option value="" disabled>
                Elegí una opción
              </option>
              {OPERATIONS_LIST.map((op) => (
                <option key={op} value={op}>
                  {operationLabel(op as Operation)}
                </option>
              ))}
            </Select>
          </div>
        </div>

        <div>
          <Label htmlFor="val-address">Dirección</Label>
          <Input
            id="val-address"
            name="address"
            type="text"
            autoComplete="street-address"
            required
            placeholder="Calle y número"
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <Label htmlFor="val-neighborhood">Barrio</Label>
            <Input
              id="val-neighborhood"
              name="neighborhood"
              type="text"
              placeholder="Ej: Palermo"
            />
          </div>
          <div>
            <Label htmlFor="val-city">Ciudad</Label>
            <Input
              id="val-city"
              name="city"
              type="text"
              placeholder="Ej: Buenos Aires"
            />
          </div>
        </div>

        <div>
          <Label htmlFor="val-message">Mensaje (opcional)</Label>
          <Textarea
            id="val-message"
            name="message"
            placeholder="Contanos más sobre la propiedad: superficie, ambientes, estado, etc."
          />
        </div>

        {status === "error" && error && (
          <p
            role="alert"
            className="rounded-lg border border-red-100 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
          >
            {error}
          </p>
        )}

        <Button
          type="submit"
          variant="gold"
          size="lg"
          disabled={status === "loading"}
          className="w-full sm:w-auto"
        >
          {status === "loading" ? "Enviando..." : "Solicitar tasación"}
        </Button>
      </div>
    </form>
  );
}

export default ValuationForm;
