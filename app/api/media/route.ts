import { NextResponse } from "next/server";
import { readdir, unlink, stat } from "fs/promises";
import path from "path";

const uploadsDir = path.join(process.cwd(), "public", "uploads");

export async function GET() {
  try {
    let files: string[] = [];
    try {
      const filenames = await readdir(uploadsDir);
      // Get stats to sort by modified time (newest first)
      const fileStats = await Promise.all(
        filenames.map(async (name) => {
          const filePath = path.join(uploadsDir, name);
          const s = await stat(filePath);
          return { name, mtime: s.mtimeMs };
        })
      );
      // Sort and map to URLs
      fileStats.sort((a, b) => b.mtime - a.mtime);
      files = fileStats.map((f) => `/uploads/${f.name}`);
    } catch {
      // Directory doesn't exist yet, return empty
    }
    return NextResponse.json({ files });
  } catch (error) {
    console.error("GET /api/media error:", error);
    return NextResponse.json({ error: "Failed to list media" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const fileUrl = searchParams.get("url");
    if (!fileUrl || !fileUrl.startsWith("/uploads/")) {
      return NextResponse.json({ error: "Invalid file URL" }, { status: 400 });
    }

    const filename = path.basename(fileUrl);
    const filepath = path.join(uploadsDir, filename);

    // Delete the file
    await unlink(filepath);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/media error:", error);
    return NextResponse.json({ error: "Failed to delete file" }, { status: 500 });
  }
}
