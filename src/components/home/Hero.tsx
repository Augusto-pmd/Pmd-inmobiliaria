import Image from "next/image";

import QuickSearch from "@/components/home/QuickSearch";

/**
 * Hero principal del home: imagen arquitectónica a pantalla completa con
 * overlay azulado (gradient brand), tagline en font-display y el buscador
 * rápido embebido.
 */
export default function Hero() {
  return (
    <section className="relative flex min-h-[85vh] items-center overflow-hidden">
      {/* Imagen de fondo */}
      <Image
        src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=2400&q=80"
        alt="Arquitectura residencial moderna"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      {/* Overlay con gradiente brand para contraste y legibilidad */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-brand-950/85 via-brand-900/70 to-brand-950/80"
        aria-hidden="true"
      />

      {/* Contenido */}
      <div className="container-site relative z-10 py-20 text-white">
        <div className="max-w-3xl animate-fade-up">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-gold-400">
            PMD Inmobiliaria
          </p>
          <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Encontrá tu lugar.{" "}
            <span className="text-gradient-brand">Construí</span> tu futuro.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
            Compra, venta y alquiler de propiedades con el respaldo
            arquitectónico de PMD. Asesoramiento premium, de principio a fin.
          </p>
        </div>

        {/* Buscador rápido */}
        <div className="mt-10 max-w-4xl">
          <QuickSearch />
        </div>
      </div>
    </section>
  );
}
