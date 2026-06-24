// GET /api/properties/[id] — obtiene una propiedad por slug o por id.

import { NextRequest, NextResponse } from "next/server";
import { getPropertyBySlug, mapProperty } from "@/lib/properties";
import { prisma } from "@/lib/prisma";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;

    // Primero intentamos por slug (caso más común desde la UI).
    let property = await getPropertyBySlug(id);

    // Si no hay match por slug, probamos buscar por id (cuid).
    if (!property) {
      const row = await prisma.property.findUnique({
        where: { id },
        include: { agent: true },
      });
      if (row) {
        property = mapProperty(row as never);
      }
    }

    if (!property) {
      return NextResponse.json(
        { error: "Propiedad no encontrada." },
        { status: 404 },
      );
    }

    return NextResponse.json(property);
  } catch (error) {
    console.error("[GET /api/properties/[id]]", error);
    return NextResponse.json(
      { error: "No se pudo obtener la propiedad." },
      { status: 500 },
    );
  }
}
