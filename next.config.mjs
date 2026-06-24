// Configuración de Next.js.
// Por defecto: app dinámica (SSR/API) para Vercel o servidor Node.
// Con STATIC_EXPORT=true: export estático para GitHub Pages (sin backend),
// con basePath del repo. No afecta el build dinámico normal.
const isStatic = process.env.STATIC_EXPORT === "true";
const repo = "Pmd-inmobiliaria";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: isStatic,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "plus.unsplash.com" },
      { protocol: "https", hostname: "res.cloudinary.com" },
    ],
  },
  ...(isStatic
    ? {
        output: "export",
        basePath: `/${repo}`,
        assetPrefix: `/${repo}/`,
        trailingSlash: true,
      }
    : {}),
};

export default nextConfig;
