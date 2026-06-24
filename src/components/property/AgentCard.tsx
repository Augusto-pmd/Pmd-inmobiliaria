import Image from "next/image";
import type { Agent } from "@/lib/types";
import { SITE } from "@/lib/constants";
import { MailIcon, PhoneIcon, WhatsAppIcon } from "../icons";

/**
 * Tarjeta del agente a cargo de la propiedad con accesos de contacto.
 * Si no se provee `agent`, usa los datos institucionales de SITE.
 */
export function AgentCard({ agent }: { agent?: Agent | null }) {
  // Resolvemos los datos de contacto: agente o, en su defecto, la inmobiliaria.
  const name = agent?.name ?? SITE.name;
  const role = agent?.role ?? "Equipo comercial";
  const photo = agent?.photo ?? null;
  const phone = agent?.phone ?? SITE.phone;
  const email = agent?.email ?? SITE.email;
  const whatsapp = agent?.whatsapp ?? SITE.whatsapp;
  const bio = agent?.bio ?? null;

  // Normalizamos el teléfono para el link tel: (sin espacios ni guiones).
  const telHref = `tel:${phone.replace(/[^\d+]/g, "")}`;
  const waHref = `https://wa.me/${whatsapp.replace(/\D/g, "")}`;
  const mailHref = `mailto:${email}`;

  // Iniciales como fallback cuando no hay foto.
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((w) => w.charAt(0))
    .join("")
    .toUpperCase();

  return (
    <div className="rounded-2xl border border-ink-100 bg-white p-5 shadow-card">
      <div className="flex items-center gap-4">
        <div className="relative size-16 shrink-0 overflow-hidden rounded-full bg-brand-50">
          {photo ? (
            <Image
              src={photo}
              alt={name}
              fill
              sizes="64px"
              className="object-cover"
            />
          ) : (
            <span className="flex size-full items-center justify-center font-display text-lg font-bold text-brand-700">
              {initials}
            </span>
          )}
        </div>
        <div className="min-w-0">
          <p className="font-display text-base font-bold text-ink-900">
            {name}
          </p>
          <p className="text-sm text-ink-500">{role}</p>
        </div>
      </div>

      {bio && <p className="mt-4 text-sm leading-relaxed text-ink-600">{bio}</p>}

      <div className="mt-5 space-y-2.5">
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] text-sm font-semibold text-white transition-colors hover:bg-[#1ebe57]"
        >
          <WhatsAppIcon className="size-5" />
          Consultar por WhatsApp
        </a>
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={telHref}
            className="flex h-11 items-center justify-center gap-2 rounded-lg border border-ink-300 text-sm font-semibold text-ink-800 transition-colors hover:border-brand-500 hover:text-brand-700"
          >
            <PhoneIcon className="size-4" />
            Llamar
          </a>
          <a
            href={mailHref}
            className="flex h-11 items-center justify-center gap-2 rounded-lg border border-ink-300 text-sm font-semibold text-ink-800 transition-colors hover:border-brand-500 hover:text-brand-700"
          >
            <MailIcon className="size-4" />
            Email
          </a>
        </div>
      </div>
    </div>
  );
}
