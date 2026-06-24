import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon, HomeIcon } from "@/components/icons";

export default function PropertyNotFound() {
  return (
    <div className="container-site flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <span className="flex size-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
        <HomeIcon className="size-8" />
      </span>
      <h1 className="mt-6 font-display text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
        Propiedad no encontrada
      </h1>
      <p className="mt-3 max-w-md text-base leading-relaxed text-ink-500">
        La propiedad que buscás no existe o ya no está disponible. Te invitamos a
        explorar el resto de nuestro catálogo.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <ButtonLink href="/propiedades" variant="primary" size="lg">
          Ver todas las propiedades
          <ArrowRightIcon className="size-5" />
        </ButtonLink>
        <ButtonLink href="/" variant="outline" size="lg">
          Volver al inicio
        </ButtonLink>
      </div>
    </div>
  );
}
