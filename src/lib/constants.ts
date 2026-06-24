// Configuración global del sitio y datos de marca de PMD Inmobiliaria.

export const SITE = {
  name: "PMD Inmobiliaria",
  brand: "PMD",
  parent: "PMD Arquitectura",
  tagline: "Encontrá tu lugar. Construí tu futuro.",
  description:
    "Compra, venta y alquiler de propiedades con la mirada de un estudio de arquitectura. Asesoramiento integral en bienes raíces en Buenos Aires.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  phone: "+54 11 0000-0000",
  whatsapp: "5491100000000",
  email: "info@pmdinmobiliaria.com",
  address: "Buenos Aires, Argentina",
  social: {
    instagram: "https://instagram.com/pmdarquitectura",
    facebook: "https://facebook.com/pmdarquitectura",
    linkedin: "https://linkedin.com/company/pmdarquitectura",
  },
} as const;

export const NAV_LINKS = [
  { label: "Inicio", href: "/" },
  { label: "Propiedades", href: "/propiedades" },
  { label: "Tasaciones", href: "/tasaciones" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Contacto", href: "/contacto" },
] as const;

// Los 3 íconos del logo inmobiliario (torre, casa, llave) como pilares de servicio.
export const SERVICE_PILLARS = [
  {
    icon: "building" as const,
    title: "Desarrollos & Arquitectura",
    description:
      "Proyectos llave en mano y propiedades de pozo con el respaldo del estudio PMD Arquitectura.",
  },
  {
    icon: "home" as const,
    title: "Compra & Venta",
    description:
      "Encontrá tu hogar ideal o vendé tu propiedad con asesoramiento profesional de principio a fin.",
  },
  {
    icon: "key" as const,
    title: "Alquileres & Gestión",
    description:
      "Alquileres residenciales, comerciales y temporales con gestión integral y transparente.",
  },
] as const;

// Barrios/zonas frecuentes para los filtros (ejemplo CABA/GBA).
export const NEIGHBORHOODS = [
  "Palermo",
  "Recoleta",
  "Belgrano",
  "Caballito",
  "Villa Urquiza",
  "Núñez",
  "Colegiales",
  "Puerto Madero",
  "Vicente López",
  "San Isidro",
  "Tigre",
  "Nordelta",
  "Pilar",
] as const;

export const PROPERTY_TYPES_LIST = [
  "CASA",
  "DEPARTAMENTO",
  "PH",
  "TERRENO",
  "LOCAL",
  "OFICINA",
  "GALPON",
  "CAMPO",
  "COCHERA",
] as const;

export const OPERATIONS_LIST = ["VENTA", "ALQUILER", "ALQUILER_TEMPORAL"] as const;
