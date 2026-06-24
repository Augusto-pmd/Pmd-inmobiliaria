import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/icons";

/**
 * CTA de tasación: invita a solicitar la valuación de una propiedad.
 * Fondo con gradiente brand y botón dorado.
 */
export default function CtaValuation() {
  return (
    <section className="py-20 sm:py-24">
      <div className="container-site">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 to-brand-900 px-8 py-14 text-center text-white shadow-elevated sm:px-12 sm:py-16">
          <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold tracking-tight sm:text-4xl">
            ¿Querés saber cuánto vale tu propiedad?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-white/80">
            Solicitá una tasación profesional y sin compromiso. Nuestro equipo
            analiza el mercado para darte el mejor valor.
          </p>
          <div className="mt-8 flex justify-center">
            <ButtonLink href="/tasaciones" variant="gold" size="lg">
              Solicitar tasación
              <ArrowRightIcon className="h-5 w-5" />
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
