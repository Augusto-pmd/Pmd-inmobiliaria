import type { MetadataRoute } from "next";
import { SITE } from "@/lib/constants";
import { getAllPropertySlugs } from "@/lib/properties";

// Permite el export estático (GitHub Pages) además del build dinámico.
export const dynamic = "force-static";

/**
 * Sitemap del sitio: páginas estáticas + fichas de propiedades.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = SITE.url.replace(/\/$/, "");
  const now = new Date();

  // Páginas estáticas principales.
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: "daily", priority: 1 },
    {
      url: `${base}/propiedades`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${base}/tasaciones`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${base}/nosotros`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${base}/contacto`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  // Fichas de propiedades (tolerante a fallos de base de datos).
  let propertyRoutes: MetadataRoute.Sitemap = [];
  try {
    const slugs = await getAllPropertySlugs();
    propertyRoutes = slugs.map((slug) => ({
      url: `${base}/propiedades/${slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    }));
  } catch {
    propertyRoutes = [];
  }

  return [...staticRoutes, ...propertyRoutes];
}
