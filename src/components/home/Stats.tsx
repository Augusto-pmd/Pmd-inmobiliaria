// Métricas institucionales destacadas en una banda oscura.
const STATS: Array<{ value: string; label: string }> = [
  { value: "+15", label: "Años de trayectoria" },
  { value: "+500", label: "Operaciones concretadas" },
  { value: "98%", label: "Clientes satisfechos" },
  { value: "PMD", label: "Respaldo PMD Arquitectura" },
];

export default function Stats() {
  return (
    <section className="bg-ink-900 py-16 sm:py-20">
      <div className="container-site">
        <dl className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block font-display text-4xl font-bold text-gold-500 sm:text-5xl">
                  {stat.value}
                </span>
                <span className="mt-2 block text-sm font-medium uppercase tracking-wide text-white/70">
                  {stat.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
