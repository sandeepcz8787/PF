import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    let hero = await prisma.heroSection.findFirst();
    if (!hero) {
      hero = await prisma.heroSection.create({
        data: { id: "hero-main" },
      });
    }
    return NextResponse.json(hero);
  } catch (error) {
    console.error("GET /api/hero error:", error);
    return NextResponse.json({ error: "Failed to fetch hero" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const hero = await prisma.heroSection.upsert({
      where: { id: "hero-main" },
      update: body,
      create: { id: "hero-main", ...body },
    });
    return NextResponse.json(hero);
  } catch (error) {
    console.error("PUT /api/hero error:", error);
    return NextResponse.json({ error: "Failed to update hero" }, { status: 500 });
  }
}
