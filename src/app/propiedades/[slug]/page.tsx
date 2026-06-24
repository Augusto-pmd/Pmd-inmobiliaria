import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  getAllPropertySlugs,
  getPropertyBySlug,
  getSimilarProperties,
} from "@/lib/properties";
import { SITE } from "@/lib/constants";
import {
  formatPrice,
  operationLabel,
  propertyTypeLabel,
  truncate,
} from "@/lib/utils";

import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/Section";
import { ArrowRightIcon, MapPinIcon } from "@/components/icons";
import { PropertyCard } from "@/components/property/PropertyCard";
import { PropertyGallery } from "@/components/property/PropertyGallery";
import { PropertyFeatures } from "@/components/property/PropertyFeatures";
import { AgentCard } from "@/components/property/AgentCard";
import { InquiryForm } from "@/components/property/InquiryForm";

const OPERATION_TONE = {
  VENTA: "brand",
  ALQUILER: "gold",
  ALQUILER_TEMPORAL: "gold",
} as const;

// Pre-genera las rutas estáticas de cada propiedad.
export async function generateStaticParams() {
  const slugs = await getAllPropertySlugs();
  return slugs.map((slug) => ({ slug }));
}

// Metadata dinámica por propiedad (SEO + Open Graph).
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);

  if (!property) {
    return {
      title: "Propiedad no encontrada",
      description: "La propiedad que buscás no está disponible.",
    };
  }

  const description = truncate(property.description, 160);
  const cover = property.images[0];

  return {
    title: property.title,
    description,
    openGraph: {
      title: `${property.title} | ${SITE.name}`,
      description,
      type: "website",
      images: cover
        ? [{ url: cover.url, alt: cover.alt || property.title }]
        : undefined,
    },
  };
}

export default async function PropertyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);

  if (!property) notFound();

  const similar = await getSimilarProperties(property, 3);

  const isRent = property.operation !== "VENTA";
  const priceLabel = formatPrice(property.price, property.currency);

  // Mapa: construimos un bbox alrededor del punto para el embed de OpenStreetMap.
  const hasMap = property.latitude != null && property.longitude != null;
  let mapSrc: string | null = null;
  if (hasMap) {
    const lat = property.latitude as number;
    const lng = property.longitude as number;
    const d = 0.01; // margen del bounding box
    const bbox = `${lng - d},${lat - d},${lng + d},${lat + d}`;
    mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lng}`;
  }

  return (
    <div className="pb-16">
      {/* Breadcrumb */}
      <nav
        aria-label="Migas de pan"
        className="container-site py-5 text-sm text-ink-500"
      >
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/" className="hover:text-brand-700">
              Inicio
            </Link>
          </li>
          <li aria-hidden className="text-ink-300">
            /
          </li>
          <li>
            <Link href="/propiedades" className="hover:text-brand-700">
              Propiedades
            </Link>
          </li>
          <li aria-hidden className="text-ink-300">
            /
          </li>
          <li className="truncate font-medium text-ink-700">
            {property.title}
          </li>
        </ol>
      </nav>

      {/* Galería */}
      <div className="container-site">
        <PropertyGallery images={property.images} title={property.title} />
      </div>

      {/* Contenido principal + sidebar */}
      <div className="container-site mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Columna principal */}
        <div className="space-y-10 lg:col-span-2">
          <header>
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone={OPERATION_TONE[property.operation]}>
                {operationLabel(property.operation)}
              </Badge>
              <Badge tone="neutral">{propertyTypeLabel(property.type)}</Badge>
              {property.featured && <Badge tone="gold">Destacada</Badge>}
              {property.status !== "DISPONIBLE" && (
                <Badge tone="ink">{property.status}</Badge>
              )}
            </div>

            <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
              {property.title}
            </h1>

            <p className="mt-3 flex items-center gap-1.5 text-base text-ink-500">
              <MapPinIcon className="size-5 shrink-0 text-brand-500" />
              {property.address}, {property.neighborhood}, {property.city},{" "}
              {property.province}
            </p>

            <div className="mt-5 flex items-baseline gap-2">
              <span className="font-display text-3xl font-extrabold text-ink-900 sm:text-4xl">
                {priceLabel}
              </span>
              {isRent && (
                <span className="text-base font-medium text-ink-400">/mes</span>
              )}
            </div>
            {property.expenses != null && property.expenses > 0 && (
              <p className="mt-1 text-sm text-ink-500">
                + {formatPrice(property.expenses, property.currency)} de expensas
              </p>
            )}
          </header>

          {/* Descripción */}
          <section>
            <h2 className="font-display text-xl font-bold text-ink-900">
              Descripción
            </h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-ink-600">
              {property.description
                .split(/\n{2,}/)
                .filter((p) => p.trim().length > 0)
                .map((paragraph, i) => (
                  <p key={i}>{paragraph.trim()}</p>
                ))}
            </div>
          </section>

          {/* Características y comodidades */}
          <PropertyFeatures property={property} />

          {/* Mapa */}
          {mapSrc && (
            <section>
              <h2 className="font-display text-xl font-bold text-ink-900">
                Ubicación
              </h2>
              <div className="mt-4 overflow-hidden rounded-2xl border border-ink-100 shadow-card">
                <iframe
                  src={mapSrc}
                  title={`Mapa de ${property.title}`}
                  loading="lazy"
                  className="aspect-[16/9] w-full"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <p className="mt-2 text-xs text-ink-400">
                {property.neighborhood}, {property.city}, {property.province}
              </p>
            </section>
          )}
        </div>

        {/* Sidebar sticky */}
        <aside className="lg:col-span-1">
          <div className="space-y-5 lg:sticky lg:top-24">
            {/* Resumen de precio */}
            <div className="rounded-2xl border border-ink-100 bg-white p-5 shadow-card">
              <p className="text-xs font-semibold uppercase tracking-wide text-ink-500">
                {operationLabel(property.operation)}
              </p>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="font-display text-2xl font-extrabold text-ink-900">
                  {priceLabel}
                </span>
                {isRent && (
                  <span className="text-sm font-medium text-ink-400">/mes</span>
                )}
              </div>
              {property.expenses != null && property.expenses > 0 && (
                <p className="mt-1 text-sm text-ink-500">
                  + {formatPrice(property.expenses, property.currency)} expensas
                </p>
              )}
            </div>

            <AgentCard agent={property.agent} />

            <InquiryForm
              propertyId={property.id}
              propertyTitle={property.title}
            />
          </div>
        </aside>
      </div>

      {/* Propiedades similares */}
      {similar.length > 0 && (
        <section className="container-site mt-20">
          <SectionHeading
            eyebrow="También te puede interesar"
            title="Propiedades similares"
          />
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
          <div className="mt-8">
            <Link
              href="/propiedades"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-800"
            >
              Ver todas las propiedades
              <ArrowRightIcon className="size-4" />
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
