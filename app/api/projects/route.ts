import { NextResponse } from "next/server";
import { prisma, serializeTags, deserializeTags } from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const featured = searchParams.get("featured");
    const published = searchParams.get("published");

    const projects = await prisma.project.findMany({
      where: {
        ...(featured === "true" ? { featured: true } : {}),
        ...(published !== "false" ? { published: true } : {}),
      },
      orderBy: { order: "asc" },
    });
    return NextResponse.json(projects.map((p) => deserializeTags(p)));
  } catch (error) {
    console.error("GET /api/projects error:", error);
    return NextResponse.json({ error: "Failed to fetch projects" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const project = await prisma.project.create({ data: serializeTags(body) });
    return NextResponse.json(deserializeTags(project), { status: 201 });
  } catch (error) {
    console.error("POST /api/projects error:", error);
    return NextResponse.json({ error: "Failed to create project" }, { status: 500 });
  }
}

