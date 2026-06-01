import { NextResponse } from "next/server";
import { prisma, serializeTags, deserializeTags } from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const published = searchParams.get("published");
    const posts = await prisma.blogPost.findMany({
      where: { ...(published !== "false" ? { published: true } : {}) },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(posts.map((p) => deserializeTags(p)));
  } catch (error) {
    console.error("GET /api/blog error:", error);
    return NextResponse.json({ error: "Failed to fetch posts" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const post = await prisma.blogPost.create({ data: serializeTags(body) });
    return NextResponse.json(deserializeTags(post), { status: 201 });
  } catch (error) {
    console.error("POST /api/blog error:", error);
    return NextResponse.json({ error: "Failed to create post" }, { status: 500 });
  }
}

