// Esquemas de validación con zod para los payloads de las API routes.
// Reflejan el contrato de la API y validan contra los enums del dominio.

import { z } from "zod";
import { OPERATIONS_LIST, PROPERTY_TYPES_LIST } from "@/lib/constants";

// Enums derivados de las constantes del dominio (mismos valores que Prisma).
const operationEnum = z.enum(
  OPERATIONS_LIST as unknown as [string, ...string[]],
);
const propertyTypeEnum = z.enum(
  PROPERTY_TYPES_LIST as unknown as [string, ...string[]],
);

/** POST /api/inquiries — consulta/lead desde ficha o contacto general. */
export const inquirySchema = z.object({
  name: z.string().trim().min(2, "Ingresá tu nombre."),
  email: z.string().trim().email("Ingresá un email válido."),
  phone: z.string().trim().min(6, "Teléfono inválido.").optional(),
  message: z.string().trim().min(5, "Contanos un poco más en el mensaje."),
  propertyId: z.string().trim().min(1).optional(),
});

/** POST /api/valuations — solicitud de tasación. */
export const valuationSchema = z.object({
  name: z.string().trim().min(2, "Ingresá tu nombre."),
  email: z.string().trim().email("Ingresá un email válido."),
  phone: z.string().trim().min(6, "Ingresá un teléfono de contacto."),
  propertyType: propertyTypeEnum,
  operation: operationEnum,
  address: z.string().trim().min(3, "Ingresá la dirección de la propiedad."),
  neighborhood: z.string().trim().min(1).optional(),
  city: z.string().trim().min(1).optional(),
  message: z.string().trim().min(1).optional(),
});

/** POST /api/subscribers — alta de suscriptor al newsletter/alertas. */
export const subscriberSchema = z.object({
  email: z.string().trim().email("Ingresá un email válido."),
});

export type InquiryInput = z.infer<typeof inquirySchema>;
export type ValuationInput = z.infer<typeof valuationSchema>;
export type SubscriberInput = z.infer<typeof subscriberSchema>;
