# PMD Inmobiliaria

> **Encontrá tu lugar. Construí tu futuro.**

Plataforma inmobiliaria de **PMD Arquitectura**: compra, venta y alquiler de
propiedades con la mirada de un estudio de arquitectura. Inspirada en portales
como Remax, ZonaProp y Argenprop, pero con la identidad de marca de PMD.

## Stack

- **Next.js 15** (App Router) + **TypeScript**
- **Tailwind CSS v4** (design system basado en la identidad de PMD)
- **Prisma** ORM — SQLite en desarrollo, listo para PostgreSQL en producción
- **Zod** para validación de formularios/API
- Renderizado en servidor (SSR/SSG) optimizado para SEO

## Puesta en marcha

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar la base de datos y cargar datos de ejemplo
npm run setup     # = prisma generate + db push + seed

# 3. Levantar el entorno de desarrollo
npm run dev       # http://localhost:3000
```

> En desarrollo se usa **SQLite** (`prisma/dev.db`), sin servidor externo.

### Scripts

| Script             | Descripción                                       |
| ------------------ | ------------------------------------------------- |
| `npm run dev`      | Servidor de desarrollo                            |
| `npm run build`    | Build de producción (genera Prisma + Next)        |
| `npm start`        | Servir el build de producción                     |
| `npm run setup`    | Genera cliente, crea la DB y la puebla            |
| `npm run db:seed`  | Recarga los datos de ejemplo                      |
| `npm run db:studio`| Abre Prisma Studio                                |
| `npm run db:reset` | Resetea la DB y vuelve a sembrar                  |
| `npm run lint`     | ESLint                                            |
| `npm run typecheck`| Chequeo de tipos                                  |

## Pasar a producción con PostgreSQL

1. En `prisma/schema.prisma`, cambiar el `datasource db`:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```
2. Apuntar `DATABASE_URL` a tu instancia de Postgres en `.env`.
3. Ejecutar `npx prisma migrate deploy` (o `db push`) y `npm run db:seed`.

## Estructura

```
src/
├── app/
│   ├── layout.tsx              # Layout raíz (fuentes, header, footer)
│   ├── page.tsx                # Home
│   ├── globals.css             # Design system (tokens de marca PMD)
│   ├── propiedades/            # Catálogo + ficha de propiedad
│   ├── nosotros/ contacto/ tasaciones/
│   └── api/                    # API REST (properties, inquiries, valuations…)
├── components/
│   ├── layout/                 # Header, Footer, WhatsApp
│   ├── home/                   # Secciones de la home
│   ├── property/               # Card, galería, filtros, ficha
│   ├── forms/                  # Contacto, tasación
│   ├── ui/                     # Primitivos (Button, Badge, Field…)
│   ├── icons.tsx               # Set de íconos (incl. motivo torre/casa/llave)
│   └── Logo.tsx                # Logo de PMD Inmobiliaria
├── lib/                        # prisma, types, utils, constants, data-access
└── prisma/                     # schema.prisma + seed.ts
```

## Identidad de marca

Colores institucionales de PMD Arquitectura, con acento dorado para la unidad
inmobiliaria:

| Token       | HEX       | Uso                          |
| ----------- | --------- | ---------------------------- |
| `brand-400` | `#26A6DD` | Celeste (Pantone 298c)       |
| `brand-500` | `#1B75B8` | Azul medio (Pantone 2383c)   |
| `brand-700` | `#004A8E` | Navy (Pantone 301c)          |
| `ink-900`   | `#262E34` | Carbón (Pantone 4280c)       |
| `gold-500`  | `#E89C12` | Acento dorado (inmobiliaria) |

El isotipo retoma los tres cuadros del logo de PMD con los íconos **torre /
casa / llave** en dorado, representando desarrollos, hogar y operación.

---

Una unidad de **PMD Arquitectura** · Buenos Aires, Argentina
