// Flag de "modo demo estático" (export para GitHub Pages).
// Cuando es true, no hay backend/API: los formularios confirman localmente
// y el catálogo filtra del lado del cliente. Se activa con
// NEXT_PUBLIC_STATIC_EXPORT=true en el build estático (ver workflow de Pages).
// En el despliegue dinámico normal (Vercel/servidor) queda en false.
export const IS_STATIC_DEMO =
  process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";
