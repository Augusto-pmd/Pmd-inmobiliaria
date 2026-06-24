import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

function img(url: string, alt: string) {
  return { url: `${url}?auto=format&fit=crop&w=1600&q=80`, alt };
}

const AGENTS = [
  {
    id: "agent-mdp",
    name: "María del Pilar Duarte",
    email: "pilar@pmdarquitectura.com",
    phone: "+54 11 4444-1001",
    whatsapp: "5491144441001",
    photo: img("https://images.unsplash.com/photo-1573496359142-b8d87734a5a2", "Asesora").url,
    role: "Directora — Arquitecta MN",
    bio: "Arquitecta y fundadora de PMD. Lidera la curaduría de propiedades con criterio de diseño.",
  },
  {
    id: "agent-jp",
    name: "Juan Pablo Méndez",
    email: "jp@pmdarquitectura.com",
    phone: "+54 11 4444-1002",
    whatsapp: "5491144441002",
    photo: img("https://images.unsplash.com/photo-1560250097-0b93528c311a", "Asesor").url,
    role: "Asesor inmobiliario senior",
    bio: "Especialista en propiedades residenciales premium en zona norte y CABA.",
  },
  {
    id: "agent-lc",
    name: "Lucía Castro",
    email: "lucia@pmdarquitectura.com",
    phone: "+54 11 4444-1003",
    whatsapp: "5491144441003",
    photo: img("https://images.unsplash.com/photo-1580489944761-15a19d654956", "Asesora").url,
    role: "Asesora inmobiliaria",
    bio: "Acompaña a clientes en alquileres y primeras inversiones.",
  },
];

type Seed = {
  slug: string;
  title: string;
  description: string;
  type: string;
  operation: string;
  status?: string;
  featured?: boolean;
  price: number;
  currency?: string;
  expenses?: number;
  address: string;
  neighborhood: string;
  city: string;
  province?: string;
  latitude?: number;
  longitude?: number;
  bedrooms?: number;
  bathrooms?: number;
  garages?: number;
  coveredArea?: number;
  totalArea?: number;
  rooms?: number;
  yearBuilt?: number;
  orientation?: string;
  amenities: string[];
  images: { url: string; alt: string }[];
  agentId: string;
};

const PROPERTIES: Seed[] = [
  {
    slug: "casa-moderna-san-isidro",
    title: "Casa moderna de autor en San Isidro",
    description:
      "Residencia de diseño contemporáneo desarrollada por estudio de arquitectura. Grandes paños vidriados, doble altura en living y conexión total con el parque. Terminaciones premium, climatización por conductos y domótica integrada.",
    type: "CASA",
    operation: "VENTA",
    featured: true,
    price: 685000,
    currency: "USD",
    address: "Av. del Libertador 16200",
    neighborhood: "San Isidro",
    city: "San Isidro",
    latitude: -34.4708,
    longitude: -58.5126,
    bedrooms: 4,
    bathrooms: 4,
    garages: 2,
    coveredArea: 320,
    totalArea: 600,
    rooms: 6,
    yearBuilt: 2021,
    orientation: "NE",
    amenities: ["Pileta", "Parrilla", "Jardín", "Domótica", "Seguridad 24h", "Doble altura"],
    images: [
      img("https://images.unsplash.com/photo-1600596542815-ffad4c1539a9", "Frente de casa moderna"),
      img("https://images.unsplash.com/photo-1600585154340-be6161a56a0c", "Living con doble altura"),
      img("https://images.unsplash.com/photo-1600607687939-ce8a6c25118c", "Cocina integrada"),
      img("https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea", "Dormitorio principal"),
    ],
    agentId: "agent-mdp",
  },
  {
    slug: "departamento-palermo-soho",
    title: "Departamento 3 ambientes en Palermo Soho",
    description:
      "Luminoso 3 ambientes a estrenar en el corazón de Palermo Soho. Balcón aterrazado con parrilla, cocina integrada y amenities de categoría. A metros de Plaza Serrano.",
    type: "DEPARTAMENTO",
    operation: "VENTA",
    featured: true,
    price: 245000,
    currency: "USD",
    expenses: 85000,
    address: "Honduras 4800",
    neighborhood: "Palermo",
    city: "CABA",
    latitude: -34.5889,
    longitude: -58.4298,
    bedrooms: 2,
    bathrooms: 2,
    garages: 1,
    coveredArea: 78,
    totalArea: 92,
    rooms: 3,
    yearBuilt: 2023,
    orientation: "N",
    amenities: ["Balcón", "Parrilla propia", "SUM", "Gimnasio", "Laundry", "Seguridad 24h"],
    images: [
      img("https://images.unsplash.com/photo-1502672260266-1c1ef2d93688", "Living luminoso"),
      img("https://images.unsplash.com/photo-1567767292278-a4f21aa2d36e", "Balcón aterrazado"),
      img("https://images.unsplash.com/photo-1556912172-45b7abe8b7e1", "Cocina integrada"),
    ],
    agentId: "agent-jp",
  },
  {
    slug: "ph-reciclado-villa-urquiza",
    title: "PH reciclado a nuevo en Villa Urquiza",
    description:
      "PH de 3 ambientes totalmente reciclado con terraza propia. Sin expensas, ideal para quienes buscan independencia y diseño. Patio con deck y posibilidad de pileta.",
    type: "PH",
    operation: "VENTA",
    featured: true,
    price: 168000,
    currency: "USD",
    address: "Bauness 2300",
    neighborhood: "Villa Urquiza",
    city: "CABA",
    latitude: -34.5719,
    longitude: -58.4889,
    bedrooms: 2,
    bathrooms: 1,
    garages: 0,
    coveredArea: 70,
    totalArea: 95,
    rooms: 3,
    yearBuilt: 2019,
    orientation: "E",
    amenities: ["Terraza propia", "Patio con deck", "Sin expensas", "Parrilla"],
    images: [
      img("https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6", "Frente PH"),
      img("https://images.unsplash.com/photo-1583847268964-b28dc8f51f92", "Terraza con deck"),
      img("https://images.unsplash.com/photo-1556909114-f6e7ad7d3136", "Interior reciclado"),
    ],
    agentId: "agent-lc",
  },
  {
    slug: "alquiler-monoambiente-recoleta",
    title: "Monoambiente premium en Recoleta",
    description:
      "Monoambiente divisible amoblado, edificio categoría con cochera opcional. Vista abierta y pleno centro de Recoleta. Disponible para alquiler.",
    type: "DEPARTAMENTO",
    operation: "ALQUILER",
    featured: false,
    price: 480000,
    currency: "ARS",
    expenses: 95000,
    address: "Av. Quintana 500",
    neighborhood: "Recoleta",
    city: "CABA",
    latitude: -34.5889,
    longitude: -58.3936,
    bedrooms: 1,
    bathrooms: 1,
    garages: 0,
    coveredArea: 42,
    totalArea: 42,
    rooms: 1,
    yearBuilt: 2018,
    orientation: "O",
    amenities: ["Amoblado", "Laundry", "Seguridad 24h", "Vista abierta"],
    images: [
      img("https://images.unsplash.com/photo-1522708323590-d24dbb6b0267", "Monoambiente moderno"),
      img("https://images.unsplash.com/photo-1554995207-c18c203602cb", "Espacio integrado"),
    ],
    agentId: "agent-lc",
  },
  {
    slug: "casa-quinta-tigre",
    title: "Casa quinta con muelle en Tigre",
    description:
      "Espectacular casa quinta sobre el río con muelle propio. Ideal escapada de fin de semana o vivienda permanente. Parque parquizado, quincho y pileta climatizada.",
    type: "CASA",
    operation: "VENTA",
    featured: true,
    price: 420000,
    currency: "USD",
    address: "Río Carapachay s/n",
    neighborhood: "Tigre",
    city: "Tigre",
    latitude: -34.3654,
    longitude: -58.6,
    bedrooms: 3,
    bathrooms: 2,
    garages: 2,
    coveredArea: 180,
    totalArea: 1200,
    rooms: 5,
    yearBuilt: 2017,
    orientation: "N",
    amenities: ["Muelle propio", "Pileta climatizada", "Quincho", "Parque", "Parrilla"],
    images: [
      img("https://images.unsplash.com/photo-1564013799919-ab600027ffc6", "Casa quinta"),
      img("https://images.unsplash.com/photo-1416331108676-a22ccb276e35", "Vista al río"),
      img("https://images.unsplash.com/photo-1505693416388-ac5ce068fe85", "Dormitorio"),
    ],
    agentId: "agent-jp",
  },
  {
    slug: "oficina-corporativa-puerto-madero",
    title: "Oficina corporativa en Puerto Madero",
    description:
      "Oficina premium en torre AAA de Puerto Madero. Planta libre, vistas al dique, cocheras y amenities corporativos. Excelente para estudio o empresa.",
    type: "OFICINA",
    operation: "ALQUILER",
    featured: false,
    price: 3200,
    currency: "USD",
    expenses: 350000,
    address: "Juana Manso 200",
    neighborhood: "Puerto Madero",
    city: "CABA",
    latitude: -34.6118,
    longitude: -58.3626,
    bathrooms: 2,
    garages: 3,
    coveredArea: 210,
    totalArea: 210,
    yearBuilt: 2016,
    orientation: "E",
    amenities: ["Planta libre", "Vista al dique", "Recepción", "Cocheras", "Seguridad 24h"],
    images: [
      img("https://images.unsplash.com/photo-1497366216548-37526070297c", "Oficina abierta"),
      img("https://images.unsplash.com/photo-1497366811353-6870744d04b2", "Sala de reuniones"),
    ],
    agentId: "agent-jp",
  },
  {
    slug: "terreno-pilar-barrio-cerrado",
    title: "Terreno en barrio cerrado de Pilar",
    description:
      "Lote interno en barrio cerrado con seguridad 24h y amenities. Listo para construir tu casa de autor. PMD puede desarrollar el proyecto arquitectónico llave en mano.",
    type: "TERRENO",
    operation: "VENTA",
    featured: false,
    price: 95000,
    currency: "USD",
    address: "Barrio Cerrado Los Robles, Pilar",
    neighborhood: "Pilar",
    city: "Pilar",
    latitude: -34.4585,
    longitude: -58.9142,
    totalArea: 850,
    amenities: ["Barrio cerrado", "Seguridad 24h", "Club house", "Apto crédito"],
    images: [
      img("https://images.unsplash.com/photo-1500382017468-9049fed747ef", "Terreno parquizado"),
      img("https://images.unsplash.com/photo-1542718610-a1d656d1884c", "Barrio cerrado"),
    ],
    agentId: "agent-mdp",
  },
  {
    slug: "departamento-belgrano-4-amb",
    title: "Departamento 4 ambientes en Belgrano",
    description:
      "Amplio 4 ambientes con dependencia en Belgrano R. Edificio de categoría con cochera cubierta. Living comedor con balcón corrido y excelente luminosidad.",
    type: "DEPARTAMENTO",
    operation: "VENTA",
    featured: false,
    price: 320000,
    currency: "USD",
    expenses: 120000,
    address: "Echeverría 2500",
    neighborhood: "Belgrano",
    city: "CABA",
    latitude: -34.5614,
    longitude: -58.456,
    bedrooms: 3,
    bathrooms: 2,
    garages: 1,
    coveredArea: 130,
    totalArea: 140,
    rooms: 4,
    yearBuilt: 2010,
    orientation: "NE",
    amenities: ["Dependencia", "Balcón corrido", "Cochera cubierta", "Baulera"],
    images: [
      img("https://images.unsplash.com/photo-1493809842364-78817add7ffb", "Living comedor"),
      img("https://images.unsplash.com/photo-1560448204-e02f11c3d0e2", "Ambiente luminoso"),
    ],
    agentId: "agent-lc",
  },
  {
    slug: "loft-industrial-colegiales",
    title: "Loft estilo industrial en Colegiales",
    description:
      "Loft único de estilo industrial en ex fábrica reciclada. Techos altos, carpinterías de hierro y terminaciones de cemento alisado. Diseño y carácter en estado puro.",
    type: "PH",
    operation: "ALQUILER_TEMPORAL",
    featured: true,
    price: 65,
    currency: "USD",
    address: "Conde 900",
    neighborhood: "Colegiales",
    city: "CABA",
    latitude: -34.575,
    longitude: -58.4494,
    bedrooms: 1,
    bathrooms: 1,
    coveredArea: 85,
    totalArea: 85,
    rooms: 2,
    yearBuilt: 2015,
    orientation: "S",
    amenities: ["Techos altos", "Cemento alisado", "Amoblado", "Wifi", "Apto profesional"],
    images: [
      img("https://images.unsplash.com/photo-1536376072261-38c75010e6c9", "Loft industrial"),
      img("https://images.unsplash.com/photo-1524758631624-e2822e304c36", "Espacio amplio"),
    ],
    agentId: "agent-mdp",
  },
  {
    slug: "local-comercial-caballito",
    title: "Local comercial a la calle en Caballito",
    description:
      "Local con gran vidriera sobre avenida de alto tránsito en Caballito. Ideal gastronomía o retail. Baño, depósito y entrepiso.",
    type: "LOCAL",
    operation: "ALQUILER",
    featured: false,
    price: 750000,
    currency: "ARS",
    address: "Av. Rivadavia 5200",
    neighborhood: "Caballito",
    city: "CABA",
    latitude: -34.6181,
    longitude: -58.4356,
    bathrooms: 1,
    coveredArea: 90,
    totalArea: 110,
    yearBuilt: 2000,
    amenities: ["Vidriera a la calle", "Entrepiso", "Depósito", "Alto tránsito"],
    images: [
      img("https://images.unsplash.com/photo-1441986300917-64674bd600d8", "Local comercial"),
      img("https://images.unsplash.com/photo-1604719312566-8912e9227c6a", "Vidriera"),
    ],
    agentId: "agent-jp",
  },
  {
    slug: "casa-minimalista-nordelta",
    title: "Casa minimalista en Nordelta",
    description:
      "Casa de líneas puras sobre laguna en Nordelta. Arquitectura minimalista, grandes aventanamientos y jardín con descenso al agua. Proyecto premiado.",
    type: "CASA",
    operation: "VENTA",
    featured: true,
    price: 950000,
    currency: "USD",
    address: "Bahía Grande, Nordelta",
    neighborhood: "Nordelta",
    city: "Tigre",
    latitude: -34.4,
    longitude: -58.65,
    bedrooms: 4,
    bathrooms: 5,
    garages: 3,
    coveredArea: 420,
    totalArea: 900,
    rooms: 6,
    yearBuilt: 2022,
    orientation: "N",
    amenities: ["Frente a laguna", "Pileta infinity", "Home theatre", "Domótica", "Muelle", "Suite principal"],
    images: [
      img("https://images.unsplash.com/photo-1613490493576-7fde63acd811", "Casa minimalista"),
      img("https://images.unsplash.com/photo-1512917774080-9991f1c4c750", "Frente a laguna"),
      img("https://images.unsplash.com/photo-1600210492486-724fe5c67fb3", "Living"),
    ],
    agentId: "agent-mdp",
  },
  {
    slug: "departamento-nunez-2-amb",
    title: "2 ambientes a estrenar en Núñez",
    description:
      "Funcional 2 ambientes a estrenar a metros del río y Barrancas. Cocina integrada, balcón con parrilla y amenities completos. Excelente oportunidad de inversión.",
    type: "DEPARTAMENTO",
    operation: "VENTA",
    featured: false,
    price: 158000,
    currency: "USD",
    expenses: 78000,
    address: "Cabildo 4900",
    neighborhood: "Núñez",
    city: "CABA",
    latitude: -34.5436,
    longitude: -58.4628,
    bedrooms: 1,
    bathrooms: 1,
    garages: 0,
    coveredArea: 48,
    totalArea: 55,
    rooms: 2,
    yearBuilt: 2024,
    orientation: "E",
    amenities: ["A estrenar", "Balcón con parrilla", "Pileta", "Gimnasio", "SUM", "Apto profesional"],
    images: [
      img("https://images.unsplash.com/photo-1545324418-cc1a3fa10c00", "2 ambientes moderno"),
      img("https://images.unsplash.com/photo-1560185007-cde436f6a4d0", "Edificio con amenities"),
    ],
    agentId: "agent-lc",
  },
];

async function main() {
  console.log("🌱 Seeding base de datos PMD Arquitectura...");

  // Limpieza idempotente
  await prisma.inquiry.deleteMany();
  await prisma.property.deleteMany();
  await prisma.agent.deleteMany();
  await prisma.valuation.deleteMany();
  await prisma.subscriber.deleteMany();

  for (const a of AGENTS) {
    await prisma.agent.create({ data: a });
  }
  console.log(`✓ ${AGENTS.length} asesores`);

  for (const p of PROPERTIES) {
    const { amenities, images, ...rest } = p;
    await prisma.property.create({
      data: {
        ...rest,
        type: rest.type as never,
        operation: rest.operation as never,
        status: (rest.status ?? "DISPONIBLE") as never,
        currency: (rest.currency ?? "USD") as never,
        amenities: JSON.stringify(amenities),
        images: JSON.stringify(images),
      },
    });
  }
  console.log(`✓ ${PROPERTIES.length} propiedades`);
  console.log("✅ Seed completo.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
