// POST /api/subscribers — alta (idempotente) de suscriptor por email.

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { subscriberSchema } from "@/lib/validation";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    const parsed = subscriberSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Datos inválidos." },
        { status: 400 },
      );
    }

    const { email } = parsed.data;

    // Upsert para evitar el error de email único en altas repetidas.
    await prisma.subscriber.upsert({
      where: { email },
      update: {},
      create: { email },
    });

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("[POST /api/subscribers]", error);
    return NextResponse.json(
      { error: "No se pudo completar la suscripción." },
      { status: 500 },
    );
  }
}
