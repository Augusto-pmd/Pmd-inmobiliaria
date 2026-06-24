// Skeleton del catálogo mientras se resuelven las propiedades en el server.
export default function Loading() {
  return (
    <div className="container-site py-10 lg:py-14">
      {/* Encabezado */}
      <div className="mb-8 space-y-3">
        <div className="h-9 w-56 animate-pulse rounded-lg bg-ink-100" />
        <div className="h-4 w-40 animate-pulse rounded bg-ink-100" />
      </div>

      <div className="lg:grid lg:grid-cols-[280px_1fr] lg:gap-8">
        {/* Sidebar de filtros */}
        <aside className="mb-6 lg:mb-0">
          <div className="h-[420px] animate-pulse rounded-xl bg-ink-100" />
        </aside>

        {/* Contenido */}
        <div>
          <div className="mb-6 flex items-center justify-between">
            <div className="h-4 w-32 animate-pulse rounded bg-ink-100" />
            <div className="h-10 w-52 animate-pulse rounded-lg bg-ink-100" />
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="overflow-hidden rounded-xl border border-ink-100 bg-white shadow-card"
              >
                <div className="aspect-[4/3] animate-pulse bg-ink-100" />
                <div className="space-y-3 p-5">
                  <div className="h-3 w-20 animate-pulse rounded bg-ink-100" />
                  <div className="h-5 w-4/5 animate-pulse rounded bg-ink-100" />
                  <div className="h-4 w-2/3 animate-pulse rounded bg-ink-100" />
                  <div className="h-7 w-32 animate-pulse rounded bg-ink-100" />
                  <div className="h-4 w-full animate-pulse rounded bg-ink-100" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
