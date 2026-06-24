import Image from "next/image";
import Link from "next/link";
import type { Property } from "@/lib/types";
import {
  cn,
  formatArea,
  formatPrice,
  operationLabel,
  propertyTypeLabel,
} from "@/lib/utils";
import { Badge } from "../ui/Badge";
import { AreaIcon, BathIcon, BedIcon, CarIcon, MapPinIcon } from "../icons";

const OPERATION_TONE = {
  VENTA: "brand",
  ALQUILER: "gold",
  ALQUILER_TEMPORAL: "gold",
} as const;

export function PropertyCard({
  property,
  className,
}: {
  property: Property;
  className?: string;
}) {
  const cover = property.images[0];
  const isRent = property.operation !== "VENTA";

  return (
    <Link
      href={`/propiedades/${property.slug}`}
      className={cn(
        "group flex flex-col overflow-hidden rounded-xl border border-ink-100 bg-white shadow-card transition-all hover:-translate-y-1 hover:shadow-elevated",
        className
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-ink-100">
        {cover && (
          <Image
            src={cover.url}
            alt={cover.alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        <div className="absolute left-3 top-3 flex gap-2">
          <Badge tone={OPERATION_TONE[property.operation]}>
            {operationLabel(property.operation)}
          </Badge>
          {property.status !== "DISPONIBLE" && (
            <Badge tone="ink">{property.status}</Badge>
          )}
        </div>
        {property.featured && (
          <span className="absolute right-3 top-3 rounded-full bg-gold-500 px-2.5 py-0.5 text-xs font-bold text-ink-950">
            Destacada
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">
          {propertyTypeLabel(property.type)}
        </p>
        <h3 className="mt-1 line-clamp-2 font-display text-lg font-bold leading-snug text-ink-900 group-hover:text-brand-700">
          {property.title}
        </h3>
        <p className="mt-1.5 flex items-center gap-1 text-sm text-ink-500">
          <MapPinIcon className="size-4 shrink-0 text-ink-400" />
          {property.neighborhood}, {property.city}
        </p>

        <div className="mt-auto pt-4">
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-2xl font-extrabold text-ink-900">
              {formatPrice(property.price, property.currency)}
            </span>
            {isRent && (
              <span className="text-sm font-medium text-ink-400">/mes</span>
            )}
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-ink-100 pt-3 text-sm text-ink-600">
            {property.bedrooms != null && (
              <Feature icon={<BedIcon className="size-4" />}>
                {property.bedrooms} dorm.
              </Feature>
            )}
            {property.bathrooms != null && (
              <Feature icon={<BathIcon className="size-4" />}>
                {property.bathrooms} baño{property.bathrooms !== 1 ? "s" : ""}
              </Feature>
            )}
            {property.garages != null && property.garages > 0 && (
              <Feature icon={<CarIcon className="size-4" />}>
                {property.garages} coch.
              </Feature>
            )}
            {property.totalArea != null && (
              <Feature icon={<AreaIcon className="size-4" />}>
                {formatArea(property.totalArea)}
              </Feature>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}

function Feature({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <span className="flex items-center gap-1.5">
      <span className="text-brand-500">{icon}</span>
      {children}
    </span>
  );
}
