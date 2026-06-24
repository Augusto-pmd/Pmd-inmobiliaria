import { SERVICE_PILLARS } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/Section";
import { PILLAR_ICONS } from "@/components/icons";

/**
 * Sección "Qué hacemos": los tres pilares de servicio en cards con ícono
 * destacado (cuadro brand + ícono en gold, evocando el logo).
 */
export default function ServicePillars() {
  return (
    <section className="py-20 sm:py-24">
      <div className="container-site">
        <SectionHeading
          eyebrow="Qué hacemos"
          title="Tres formas de acompañarte"
          description="Un servicio integral pensado para cada etapa de tu proyecto inmobiliario."
          align="center"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SERVICE_PILLARS.map((pilar) => {
            const Icon = PILLAR_ICONS[pilar.icon];
            return (
              <article
                key={pilar.title}
                className="group rounded-2xl border border-ink-100 bg-white p-8 shadow-card transition-shadow hover:shadow-elevated"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-700">
                  <Icon className="h-7 w-7 text-gold-400" />
                </div>
                <h3 className="mt-6 font-display text-xl font-bold text-ink-900">
                  {pilar.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-ink-500">
                  {pilar.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
