"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";
import { ArrowLeftIcon, ArrowRightIcon } from "../icons";

/**
 * Paginación basada en links. Preserva todos los filtros actuales de la URL
 * y solo modifica el param `page`. Genera Anterior/Siguiente + números con
 * elipsis cuando hay muchas páginas.
 */
export function Pagination({
  page,
  totalPages,
}: {
  page: number;
  totalPages: number;
}) {
  const params = useSearchParams();

  if (totalPages <= 1) return null;

  // Construye el href preservando los params existentes.
  function hrefFor(target: number) {
    const next = new URLSearchParams(params.toString());
    if (target <= 1) next.delete("page");
    else next.set("page", String(target));
    const query = next.toString();
    return query ? `/propiedades?${query}` : "/propiedades";
  }

  const pages = pageNumbers(page, totalPages);

  return (
    <nav
      aria-label="Paginación de propiedades"
      className="flex items-center justify-center gap-1.5"
    >
      <PageLink
        href={hrefFor(page - 1)}
        disabled={page <= 1}
        ariaLabel="Página anterior"
      >
        <ArrowLeftIcon className="size-4" />
        <span className="hidden sm:inline">Anterior</span>
      </PageLink>

      {pages.map((p, i) =>
        p === "…" ? (
          <span
            key={`ellipsis-${i}`}
            className="px-2 text-sm text-ink-400"
            aria-hidden
          >
            …
          </span>
        ) : (
          <Link
            key={p}
            href={hrefFor(p)}
            aria-current={p === page ? "page" : undefined}
            className={cn(
              "inline-flex h-10 min-w-10 items-center justify-center rounded-lg px-3 text-sm font-semibold transition-colors",
              p === page
                ? "bg-brand-700 text-white"
                : "border border-ink-200 bg-white text-ink-700 hover:border-brand-500 hover:text-brand-700"
            )}
          >
            {p}
          </Link>
        )
      )}

      <PageLink
        href={hrefFor(page + 1)}
        disabled={page >= totalPages}
        ariaLabel="Página siguiente"
      >
        <span className="hidden sm:inline">Siguiente</span>
        <ArrowRightIcon className="size-4" />
      </PageLink>
    </nav>
  );
}

function PageLink({
  href,
  disabled,
  ariaLabel,
  children,
}: {
  href: string;
  disabled?: boolean;
  ariaLabel: string;
  children: React.ReactNode;
}) {
  const className =
    "inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-ink-200 bg-white px-3 text-sm font-semibold text-ink-700 transition-colors hover:border-brand-500 hover:text-brand-700";

  if (disabled) {
    return (
      <span
        aria-disabled
        aria-label={ariaLabel}
        className={cn(className, "pointer-events-none opacity-40")}
      >
        {children}
      </span>
    );
  }

  return (
    <Link href={href} aria-label={ariaLabel} className={className}>
      {children}
    </Link>
  );
}

/** Calcula la secuencia de páginas a mostrar con elipsis. */
function pageNumbers(current: number, total: number): (number | "…")[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const result: (number | "…")[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  if (start > 2) result.push("…");
  for (let p = start; p <= end; p++) result.push(p);
  if (end < total - 1) result.push("…");

  result.push(total);
  return result;
}
