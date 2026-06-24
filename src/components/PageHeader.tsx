import { cn } from "@/lib/utils";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  /** Variante de fondo de la banda. */
  variant?: "brand" | "ink";
  className?: string;
}

/**
 * Encabezado de página reutilizable: banda con gradiente institucional,
 * eyebrow opcional, título en font-display y bajada opcional.
 */
export function PageHeader({
  title,
  subtitle,
  eyebrow,
  variant = "brand",
  className,
}: PageHeaderProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden",
        variant === "brand"
          ? "bg-gradient-to-br from-brand-700 via-brand-600 to-brand-800"
          : "bg-gradient-to-br from-ink-900 via-ink-800 to-ink-950",
        className
      )}
    >
      {/* Detalle decorativo dorado sutil */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-gold-500/10 blur-3xl"
      />
      <div className="container-site relative py-14 sm:py-20">
        {eyebrow && (
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-gold-300">
            {eyebrow}
          </p>
        )}
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-brand-50/90 sm:text-lg">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}

export default PageHeader;
