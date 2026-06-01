import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    let config = await prisma.siteConfig.findUnique({
      where: { id: "site-config" },
    });
    if (!config) {
      config = await prisma.siteConfig.create({
        data: { id: "site-config" },
      });
    }
    return NextResponse.json(config);
  } catch (error) {
    console.error("GET /api/config error:", error);
    return NextResponse.json({ error: "Failed to fetch site config" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const config = await prisma.siteConfig.upsert({
      where: { id: "site-config" },
      update: body,
      create: { id: "site-config", ...body },
    });
    return NextResponse.json(config);
  } catch (error) {
    console.error("PUT /api/config error:", error);
    return NextResponse.json({ error: "Failed to update site config" }, { status: 500 });
  }
}
