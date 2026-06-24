// POST /api/inquiries — registra una consulta/lead.

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { inquirySchema } from "@/lib/validation";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    const parsed = inquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Datos inválidos." },
        { status: 400 },
      );
    }

    const { name, email, phone, message, propertyId } = parsed.data;

    await prisma.inquiry.create({
      data: { name, email, phone, message, propertyId },
    });

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("[POST /api/inquiries]", error);
    return NextResponse.json(
      { error: "No se pudo enviar la consulta." },
      { status: 500 },
    );
  }
}
