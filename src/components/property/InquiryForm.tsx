"use client";

import { useState, type FormEvent } from "react";
import { Button } from "../ui/Button";
import { Input, Label, Textarea } from "../ui/Field";
import { CheckIcon } from "../icons";
import { IS_STATIC_DEMO } from "@/lib/static";

type Status = "idle" | "loading" | "success" | "error";

/**
 * Formulario de consulta sobre una propiedad puntual.
 * Envía POST /api/inquiries con {name,email,phone,message,propertyId}.
 */
export function InquiryForm({
  propertyId,
  propertyTitle,
}: {
  propertyId: string;
  propertyTitle: string;
}) {
  const defaultMessage = `Hola, me interesa la propiedad: ${propertyTitle}. Quisiera recibir más información.`;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState(defaultMessage);
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");

    // Modo demo estático: sin backend, confirmamos localmente.
    if (IS_STATIC_DEMO) {
      setStatus("success");
      return;
    }

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone: phone || undefined,
          message,
          propertyId,
        }),
      });

      if (!res.ok) throw new Error("Error en la solicitud");

      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-6 text-center">
        <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-emerald-500 text-white">
          <CheckIcon className="size-6" />
        </div>
        <h3 className="mt-4 font-display text-lg font-bold text-ink-900">
          ¡Consulta enviada!
        </h3>
        <p className="mt-1.5 text-sm text-ink-600">
          Gracias por tu interés. Un asesor de PMD se va a contactar con vos a la
          brevedad.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-ink-100 bg-white p-5 shadow-card"
    >
      <h3 className="font-display text-lg font-bold text-ink-900">
        Consultar por esta propiedad
      </h3>
      <p className="mt-1 text-sm text-ink-500">
        Dejanos tus datos y te respondemos enseguida.
      </p>

      <div className="mt-5 space-y-4">
        <div>
          <Label htmlFor="inquiry-name">Nombre y apellido</Label>
          <Input
            id="inquiry-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Tu nombre"
          />
        </div>

        <div>
          <Label htmlFor="inquiry-email">Email</Label>
          <Input
            id="inquiry-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="tu@email.com"
          />
        </div>

        <div>
          <Label htmlFor="inquiry-phone">Teléfono (opcional)</Label>
          <Input
            id="inquiry-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+54 11 ..."
          />
        </div>

        <div>
          <Label htmlFor="inquiry-message">Mensaje</Label>
          <Textarea
            id="inquiry-message"
            name="message"
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>

        {status === "error" && (
          <p className="text-sm font-medium text-red-600">
            No pudimos enviar tu consulta. Por favor, intentá de nuevo.
          </p>
        )}

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full"
          disabled={status === "loading"}
        >
          {status === "loading" ? "Enviando…" : "Enviar consulta"}
        </Button>
      </div>
    </form>
  );
}
