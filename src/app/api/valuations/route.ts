// POST /api/valuations — registra una solicitud de tasación.

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { valuationSchema } from "@/lib/validation";
import type { Operation, PropertyType } from "@/lib/types";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    const parsed = valuationSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Datos inválidos." },
        { status: 400 },
      );
    }

    await prisma.valuation.create({
      data: {
        ...parsed.data,
        propertyType: parsed.data.propertyType as PropertyType,
        operation: parsed.data.operation as Operation,
      },
    });

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("[POST /api/valuations]", error);
    return NextResponse.json(
      { error: "No se pudo enviar la solicitud de tasación." },
      { status: 500 },
    );
  }
}
