import type { Metadata } from "next";
import Image from "next/image";
import { SITE, SERVICE_PILLARS } from "@/lib/constants";
import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import {
  PILLAR_ICONS,
  CheckIcon,
  ArrowRightIcon,
  MailIcon,
  PhoneIcon,
} from "@/components/icons";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "PMD Inmobiliaria es la unidad de bienes raíces de PMD Arquitectura. Conocé nuestra historia, valores y equipo de asesores.",
};

// Valores institucionales de PMD Inmobiliaria.
const VALUES = [
  {
    title: "Transparencia",
    description:
      "Información clara y honesta en cada etapa. Sin letra chica ni sorpresas.",
  },
  {
    title: "Mirada arquitectónica",
    description:
      "Evaluamos cada propiedad con el ojo técnico de un estudio de arquitectura.",
  },
  {
    title: "Acompañamiento integral",
    description:
      "Te asesoramos de principio a fin, desde la búsqueda hasta la firma.",
  },
  {
    title: "Compromiso con el futuro",
    description:
      "Pensamos en inversiones que crezcan con vos y con la ciudad.",
  },
];

export default async function NosotrosPage() {
  // Equipo de asesores (si la base aún no tiene datos, se omite la sección).
  let team: Awaited<ReturnType<typeof prisma.agent.findMany>> = [];
  try {
    team = await prisma.agent.findMany({
      orderBy: { createdAt: "asc" },
    });
  } catch {
    team = [];
  }

  return (
    <>
      <PageHeader
        eyebrow={`Una unidad de ${SITE.parent}`}
        title="Nosotros"
        subtitle="Somos la unidad de bienes raíces de PMD Arquitectura: combinamos el rigor técnico de un estudio con el asesoramiento cercano de una inmobiliaria premium."
      />

      {/* Historia / propuesta de valor */}
      <section className="container-site py-16 sm:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Nuestra historia"
              title="Arquitectura y bienes raíces, bajo un mismo techo"
            />
            <div className="mt-5 space-y-4 text-base leading-relaxed text-ink-600">
              <p>
                {SITE.name} nace dentro de {SITE.parent} con una convicción
                simple: comprar, vender o alquilar una propiedad es una de las
                decisiones más importantes de la vida y merece el mejor
                asesoramiento posible.
              </p>
              <p>
                Por eso miramos cada propiedad como lo haría un arquitecto:
                entendemos la calidad constructiva, el potencial de un espacio y
                el valor real de una ubicación. Esa perspectiva nos permite
                acompañarte con datos concretos y una visión a futuro.
              </p>
              <p className="font-semibold text-ink-900">
                {SITE.tagline}
              </p>
            </div>
            <div className="mt-7">
              <ButtonLink href="/propiedades" variant="primary" size="lg">
                Ver propiedades
                <ArrowRightIcon className="size-4" />
              </ButtonLink>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-elevated">
            <Image
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80"
              alt="Edificio de arquitectura moderna representando a PMD"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Pilares de servicio */}
      <section className="bg-ink-50 py-16 sm:py-24">
        <div className="container-site">
          <SectionHeading
            eyebrow="Qué hacemos"
            title="Tres pilares, un servicio integral"
            description="Acompañamos cada etapa del recorrido inmobiliario con equipos especializados."
            align="center"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {SERVICE_PILLARS.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.icon];
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-ink-100 bg-white p-7 shadow-card"
                >
                  <span className="flex size-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                    <Icon className="size-6" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-ink-900">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="container-site py-16 sm:py-24">
        <SectionHeading
          eyebrow="Nuestros valores"
          title="Lo que nos define"
          align="center"
        />
        <div className="mx-auto mt-12 grid max-w-4xl gap-6 sm:grid-cols-2">
          {VALUES.map((value) => (
            <div
              key={value.title}
              className="flex gap-4 rounded-xl border border-ink-100 bg-white p-6 shadow-card"
            >
              <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-gold-50 text-gold-600">
                <CheckIcon className="size-5" />
              </span>
              <div>
                <h3 className="font-display text-base font-bold text-ink-900">
                  {value.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-500">
                  {value.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Equipo */}
      {team.length > 0 && (
        <section className="bg-ink-50 py-16 sm:py-24">
          <div className="container-site">
            <SectionHeading
              eyebrow="Nuestro equipo"
              title="Asesores que te acompañan"
              description="Profesionales con experiencia en el mercado inmobiliario y respaldo arquitectónico."
              align="center"
            />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {team.map((agent) => (
                <article
                  key={agent.id}
                  className="overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-card"
                >
                  <div className="relative aspect-[4/3] bg-brand-50">
                    {agent.photo ? (
                      <Image
                        src={agent.photo}
                        alt={`Foto de ${agent.name}`}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <span className="font-display text-4xl font-bold text-brand-200">
                          {agent.name
                            .split(" ")
                            .map((p) => p[0])
                            .slice(0, 2)
                            .join("")}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-lg font-bold text-ink-900">
                      {agent.name}
                    </h3>
                    <Badge tone="gold" className="mt-2">
                      {agent.role}
                    </Badge>
                    {agent.bio && (
                      <p className="mt-3 text-sm leading-relaxed text-ink-500">
                        {agent.bio}
                      </p>
                    )}
                    <div className="mt-4 flex flex-col gap-2 text-sm text-ink-600">
                      <a
                        href={`mailto:${agent.email}`}
                        className="inline-flex items-center gap-2 hover:text-brand-700"
                      >
                        <MailIcon className="size-4 text-ink-400" />
                        {agent.email}
                      </a>
                      <a
                        href={`tel:${agent.phone}`}
                        className="inline-flex items-center gap-2 hover:text-brand-700"
                      >
                        <PhoneIcon className="size-4 text-ink-400" />
                        {agent.phone}
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA final */}
      <section className="container-site py-16 sm:py-24">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 via-brand-600 to-brand-800 px-8 py-14 text-center shadow-elevated sm:px-16">
          <div
            aria-hidden
            className="pointer-events-none absolute -left-16 -top-16 size-64 rounded-full bg-gold-500/10 blur-3xl"
          />
          <h2 className="relative font-display text-2xl font-extrabold text-white sm:text-3xl">
            ¿Listo para dar el próximo paso?
          </h2>
          <p className="relative mx-auto mt-3 max-w-xl text-base text-brand-50/90">
            Contanos qué buscás y un asesor de PMD te va a acompañar en cada
            decisión.
          </p>
          <div className="relative mt-7 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/contacto" variant="gold" size="lg">
              Contactanos
            </ButtonLink>
            <ButtonLink
              href="/tasaciones"
              variant="outline"
              size="lg"
              className="border-white/40 text-white hover:border-white hover:text-white"
            >
              Tasá tu propiedad
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
