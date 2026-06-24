"use client";

import Image from "next/image";
import { useState } from "react";
import type { PropertyImage } from "@/lib/types";
import { cn } from "@/lib/utils";
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon } from "../icons";

/**
 * Galería de imágenes de una propiedad.
 * - Imagen principal grande + thumbnails clickeables (cambian la principal).
 * - Click en la principal abre un lightbox a pantalla completa con navegación.
 * - Maneja el caso de una sola imagen (o ninguna).
 */
export function PropertyGallery({
  images,
  title,
}: {
  images: PropertyImage[];
  title: string;
}) {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  const hasImages = images.length > 0;
  const current = hasImages ? images[active] : null;

  // Navegación cíclica entre imágenes.
  function go(delta: number) {
    setActive((prev) => {
      const next = (prev + delta + images.length) % images.length;
      return next;
    });
  }

  if (!hasImages) {
    return (
      <div className="flex aspect-[16/9] w-full items-center justify-center rounded-2xl bg-ink-100 text-ink-400">
        Sin imágenes disponibles
      </div>
    );
  }

  return (
    <div>
      {/* Imagen principal */}
      <button
        type="button"
        onClick={() => setLightbox(true)}
        className="group relative block aspect-[16/10] w-full overflow-hidden rounded-2xl bg-ink-100 sm:aspect-[16/9]"
        aria-label="Ampliar imagen"
      >
        <Image
          src={current!.url}
          alt={current!.alt || title}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 66vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
        {images.length > 1 && (
          <span className="absolute bottom-3 right-3 rounded-full bg-ink-950/70 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
            {active + 1} / {images.length}
          </span>
        )}
      </button>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-6">
          {images.map((img, i) => (
            <button
              key={`${img.url}-${i}`}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Ver imagen ${i + 1}`}
              aria-current={i === active}
              className={cn(
                "relative aspect-[4/3] overflow-hidden rounded-lg bg-ink-100 ring-2 ring-transparent transition",
                i === active
                  ? "ring-brand-500"
                  : "opacity-80 hover:opacity-100"
              )}
            >
              <Image
                src={img.url}
                alt={img.alt || `${title} — imagen ${i + 1}`}
                fill
                sizes="(max-width: 640px) 25vw, 120px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink-950/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Galería de imágenes"
          onClick={() => setLightbox(false)}
        >
          <button
            type="button"
            onClick={() => setLightbox(false)}
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20"
            aria-label="Cerrar"
          >
            <CloseIcon className="size-6" />
          </button>

          <div
            className="relative h-full max-h-[85vh] w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={current!.url}
              alt={current!.alt || title}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  go(-1);
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20"
                aria-label="Imagen anterior"
              >
                <ArrowLeftIcon className="size-6" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  go(1);
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20"
                aria-label="Imagen siguiente"
              >
                <ArrowRightIcon className="size-6" />
              </button>
              <span className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-3 py-1 text-sm font-semibold text-white">
                {active + 1} / {images.length}
              </span>
            </>
          )}
        </div>
      )}
    </div>
  );
}
