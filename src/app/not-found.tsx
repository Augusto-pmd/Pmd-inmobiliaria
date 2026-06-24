import type { Metadata } from "next";
import { Logo } from "@/components/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Página no encontrada",
};

export default function NotFound() {
  return (
    <main className="relative flex min-h-[70vh] items-center overflow-hidden bg-gradient-to-br from-brand-700 via-brand-600 to-brand-800">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-gold-500/10 blur-3xl"
      />
      <div className="container-site relative py-20 text-center">
        <div className="mx-auto inline-flex rounded-2xl bg-white/95 px-5 py-4 shadow-elevated">
          <Logo variant="full" />
        </div>

        <p className="mt-10 font-display text-7xl font-extrabold tracking-tight text-gold-400 sm:text-8xl">
          404
        </p>
        <h1 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
          No encontramos esta página
        </h1>
        <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-brand-50/90">
          Es posible que el enlace haya cambiado o que la propiedad ya no esté
          disponible. Volvé al inicio para seguir buscando tu lugar.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" variant="gold" size="lg">
            Volver al inicio
            <ArrowRightIcon className="size-4" />
          </ButtonLink>
          <ButtonLink
            href="/propiedades"
            variant="outline"
            size="lg"
            className="border-white/40 text-white hover:border-white hover:text-white"
          >
            Ver propiedades
          </ButtonLink>
        </div>
      </div>
    </main>
  );
}
