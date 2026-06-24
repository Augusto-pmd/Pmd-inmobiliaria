import type { MetadataRoute } from "next";
import { SITE } from "@/lib/constants";

// Permite el export estático (GitHub Pages) además del build dinámico.
export const dynamic = "force-static";

/**
 * robots.txt: permite el rastreo completo y expone el sitemap.
 */
export default function robots(): MetadataRoute.Robots {
  const base = SITE.url.replace(/\/$/, "");

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: `${base}/sitemap.xml`,
  };
}
