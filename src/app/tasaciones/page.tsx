import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/ui/Section";
import { ValuationForm } from "@/components/forms/ValuationForm";
import {
  SearchIcon,
  BuildingIcon,
  CheckIcon,
} from "@/components/icons";

export const metadata: Metadata = {
  title: "Tasaciones",
  description:
    "Conocé el valor real de tu propiedad con la tasación profesional de PMD Inmobiliaria. Análisis de mercado con mirada arquitectónica.",
};

// Pasos del proceso de tasación.
const STEPS = [
  {
    icon: SearchIcon,
    title: "1. Contanos sobre tu propiedad",
    description:
      "Completá el formulario con los datos principales: tipo, ubicación y características.",
  },
  {
    icon: BuildingIcon,
    title: "2. Analizamos el mercado",
    description:
      "Cruzamos tu propiedad con datos del mercado y la evaluamos con criterio arquitectónico.",
  },
  {
    icon: CheckIcon,
    title: "3. Recibís tu estimación",
    description:
      "Te enviamos un informe con el valor estimado y recomendaciones para tu operación.",
  },
];

// Beneficios de tasar con PMD.
const BENEFITS = [
  "Tasación sin costo ni compromiso",
  "Mirada técnica de un estudio de arquitectura",
  "Análisis comparativo de mercado actualizado",
  "Asesoramiento para optimizar el valor de tu propiedad",
  "Confidencialidad y respuesta ágil",
];

export default function TasacionesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Tasaciones"
        title="Conocé el valor real de tu propiedad"
        subtitle="Tasamos tu inmueble con criterio profesional y mirada arquitectónica, para que tomes la mejor decisión."
      />

      {/* Proceso en 3 pasos */}
      <section className="container-site py-16 sm:py-24">
        <SectionHeading
          eyebrow="Cómo funciona"
          title="Un proceso simple y transparente"
          description="En tres pasos te ayudamos a conocer cuánto vale tu propiedad."
          align="center"
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="rounded-2xl border border-ink-100 bg-white p-7 shadow-card"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-gold-50 text-gold-600">
                  <Icon className="size-6" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-ink-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Beneficios + Formulario */}
      <section className="bg-ink-50 py-16 sm:py-24">
        <div className="container-site">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Por qué tasar con PMD"
                title="Una tasación que suma valor"
              />
              <ul className="mt-7 space-y-4">
                {BENEFITS.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                      <CheckIcon className="size-4" />
                    </span>
                    <span className="text-sm leading-relaxed text-ink-700">
                      {benefit}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Formulario de tasación */}
            <div className="rounded-2xl border border-ink-100 bg-white p-6 shadow-card sm:p-8">
              <h2 className="font-display text-2xl font-bold text-ink-900">
                Solicitá tu tasación
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">
                Completá los datos de tu propiedad y te enviamos una estimación
                sin cargo.
              </p>
              <ValuationForm className="mt-7" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
