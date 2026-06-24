"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Label, Input, Textarea } from "@/components/ui/Field";
import { CheckIcon } from "@/components/icons";
import { IS_STATIC_DEMO } from "@/lib/static";

type Status = "idle" | "loading" | "success" | "error";

interface ContactFormProps {
  /** Si se pasa, la consulta queda asociada a una propiedad. */
  propertyId?: string;
  className?: string;
}

/**
 * Formulario de contacto general.
 * Envía POST /api/inquiries con {name,email,phone,message,propertyId?}.
 */
export function ContactForm({ propertyId, className }: ContactFormProps) {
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
      phone: String(formData.get("phone") ?? "").trim() || undefined,
      message: String(formData.get("message") ?? "").trim(),
      propertyId,
    };

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("No se pudo enviar la consulta.");
      setStatus("success");
      event.currentTarget.reset();
    } catch {
      setStatus("error");
      setError("Ocurrió un error al enviar tu consulta. Probá de nuevo.");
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
              ¡Recibimos tu consulta!
            </h3>
            <p className="mt-1 text-sm text-ink-500">
              Un asesor de PMD se pondrá en contacto con vos a la brevedad.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setStatus("idle")}
          >
            Enviar otra consulta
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
            <Label htmlFor="contact-name">Nombre y apellido</Label>
            <Input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              placeholder="Tu nombre"
            />
          </div>
          <div>
            <Label htmlFor="contact-phone">Teléfono</Label>
            <Input
              id="contact-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+54 11 ..."
            />
          </div>
        </div>

        <div>
          <Label htmlFor="contact-email">Email</Label>
          <Input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="vos@email.com"
          />
        </div>

        <div>
          <Label htmlFor="contact-message">Mensaje</Label>
          <Textarea
            id="contact-message"
            name="message"
            required
            placeholder="Contanos en qué podemos ayudarte..."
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
          variant="primary"
          size="lg"
          disabled={status === "loading"}
          className="w-full sm:w-auto"
        >
          {status === "loading" ? "Enviando..." : "Enviar consulta"}
        </Button>
      </div>
    </form>
  );
}

export default ContactForm;
