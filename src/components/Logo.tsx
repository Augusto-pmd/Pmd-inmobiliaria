import { cn } from "@/lib/utils";
import { BuildingIcon, HomeIcon, KeyIcon } from "./icons";

interface LogoProps {
  className?: string;
  /** "full" muestra el isotipo + wordmark; "mark" solo el isotipo. */
  variant?: "full" | "mark";
  /** Invierte colores para fondos oscuros. */
  inverted?: boolean;
}

/**
 * Logo de PMD Inmobiliaria.
 * Isotipo: tres cuadros en los azules institucionales con los íconos
 * torre / casa / llave en dorado. Wordmark "PMD" + "INMOBILIARIA".
 */
export function Logo({ className, variant = "full", inverted = false }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="grid grid-cols-3 gap-[3px]" aria-hidden>
        <Square className="bg-brand-400">
          <BuildingIcon className="size-3.5 text-gold-400" strokeWidth={2} />
        </Square>
        <Square className="bg-brand-500">
          <HomeIcon className="size-3.5 text-gold-400" strokeWidth={2} />
        </Square>
        <Square className="bg-brand-700">
          <KeyIcon className="size-3.5 text-gold-400" strokeWidth={2} />
        </Square>
      </span>

      {variant === "full" && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-display text-xl font-extrabold tracking-tight",
              inverted ? "text-white" : "text-ink-900"
            )}
          >
            PMD
          </span>
          <span
            className={cn(
              "text-[0.6rem] font-semibold uppercase tracking-[0.28em]",
              inverted ? "text-gold-300" : "text-gold-600"
            )}
          >
            Inmobiliaria
          </span>
        </span>
      )}
    </span>
  );
}

function Square({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "flex size-6 items-center justify-center rounded-[5px] shadow-sm",
        className
      )}
    >
      {children}
    </span>
  );
}
