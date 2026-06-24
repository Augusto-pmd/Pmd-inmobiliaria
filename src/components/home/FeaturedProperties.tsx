import { getFeaturedProperties } from "@/lib/properties";
import { SectionHeading } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { PropertyCard } from "@/components/property/PropertyCard";
import { ArrowRightIcon } from "@/components/icons";

/**
 * Selección destacada de propiedades. Server component async que consume
 * getFeaturedProperties y las muestra en una grilla responsive.
 */
export default async function FeaturedProperties() {
  const properties = await getFeaturedProperties(6);

  if (properties.length === 0) {
    return null;
  }

  return (
    <section className="bg-ink-50 py-20 sm:py-24">
      <div className="container-site">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Selección PMD"
            title="Propiedades destacadas"
            description="Una curaduría de oportunidades elegidas por nuestro equipo."
          />
          <ButtonLink
            href="/propiedades"
            variant="outline"
            size="md"
            className="hidden md:inline-flex"
          >
            Ver todas las propiedades
            <ArrowRightIcon className="h-5 w-5" />
          </ButtonLink>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

        <div className="mt-10 flex justify-center md:hidden">
          <ButtonLink href="/propiedades" variant="outline" size="md">
            Ver todas las propiedades
            <ArrowRightIcon className="h-5 w-5" />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
