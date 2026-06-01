import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import path from "path";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// Create a local SQLite database adapter for local storage (matches prisma.config.ts location)
const dbPath = path.join(process.cwd(), "dev.db");
const adapter = new PrismaBetterSqlite3({
  url: dbPath,
});

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter,
    log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export function deserializeTags(item: any): any {
  if (!item) return item;
  return {
    ...item,
    tags: item.tags ? item.tags.split(",").map((t: string) => t.trim()).filter(Boolean) : []
  };
}

export function serializeTags(item: any): any {
  if (!item) return item;
  return {
    ...item,
    tags: Array.isArray(item.tags) ? item.tags.join(",") : (item.tags || "")
  };
}



