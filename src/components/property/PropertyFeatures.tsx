import type { ReactNode } from "react";
import type { Property } from "@/lib/types";
import { formatArea } from "@/lib/utils";
import {
  AreaIcon,
  BathIcon,
  BedIcon,
  CarIcon,
  CheckIcon,
  HomeIcon,
} from "../icons";

/**
 * Grilla de características de la propiedad + lista de amenities.
 * Presentational: sólo muestra los datos que existen (no null/undefined).
 */
export function PropertyFeatures({ property }: { property: Property }) {
  const features: { icon: ReactNode; label: string; value: string }[] = [];

  if (property.bedrooms != null) {
    features.push({
      icon: <BedIcon className="size-5" />,
      label: "Dormitorios",
      value: String(property.bedrooms),
    });
  }
  if (property.bathrooms != null) {
    features.push({
      icon: <BathIcon className="size-5" />,
      label: property.bathrooms === 1 ? "Baño" : "Baños",
      value: String(property.bathrooms),
    });
  }
  if (property.garages != null) {
    features.push({
      icon: <CarIcon className="size-5" />,
      label: property.garages === 1 ? "Cochera" : "Cocheras",
      value: String(property.garages),
    });
  }
  if (property.rooms != null) {
    features.push({
      icon: <HomeIcon className="size-5" />,
      label: property.rooms === 1 ? "Ambiente" : "Ambientes",
      value: String(property.rooms),
    });
  }
  if (property.coveredArea != null) {
    features.push({
      icon: <AreaIcon className="size-5" />,
      label: "Sup. cubierta",
      value: formatArea(property.coveredArea) ?? "—",
    });
  }
  if (property.totalArea != null) {
    features.push({
      icon: <AreaIcon className="size-5" />,
      label: "Sup. total",
      value: formatArea(property.totalArea) ?? "—",
    });
  }
  if (property.yearBuilt != null) {
    features.push({
      icon: <HomeIcon className="size-5" />,
      label: "Año",
      value: String(property.yearBuilt),
    });
  }
  if (property.orientation) {
    features.push({
      icon: <AreaIcon className="size-5" />,
      label: "Orientación",
      value: property.orientation,
    });
  }

  const hasFeatures = features.length > 0;
  const hasAmenities = property.amenities.length > 0;

  if (!hasFeatures && !hasAmenities) return null;

  return (
    <section className="space-y-8">
      {hasFeatures && (
        <div>
          <h2 className="font-display text-xl font-bold text-ink-900">
            Características
          </h2>
          <dl className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {features.map((f, i) => (
              <div
                key={`${f.label}-${i}`}
                className="flex flex-col gap-1 rounded-xl border border-ink-100 bg-white p-4 shadow-card"
              >
                <span className="text-brand-500">{f.icon}</span>
                <dd className="font-display text-lg font-bold text-ink-900">
                  {f.value}
                </dd>
                <dt className="text-xs font-medium uppercase tracking-wide text-ink-500">
                  {f.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>
      )}

      {hasAmenities && (
        <div>
          <h2 className="font-display text-xl font-bold text-ink-900">
            Comodidades
          </h2>
          <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {property.amenities.map((amenity) => (
              <li
                key={amenity}
                className="flex items-center gap-2 text-sm text-ink-700"
              >
                <CheckIcon className="size-4 shrink-0 text-brand-500" />
                {amenity}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
