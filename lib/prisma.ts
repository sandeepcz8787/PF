import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

let prismaClientOptions: any = {};

const databaseUrl = process.env.DATABASE_URL || '';
const isPlaceholder = databaseUrl.includes('[YOUR-PASSWORD]') || databaseUrl.includes('[YOUR-PROJECT-REF]') || databaseUrl.includes('your-');
const isPostgres = (databaseUrl.startsWith('postgres') || databaseUrl.startsWith('postgresql')) && !isPlaceholder;

if (isPostgres) {
  // Dynamic require to prevent loading pg on SQLite-only envs, or better-sqlite3 on Vercel
  const { Pool } = require("pg");
  const { PrismaPg } = require("@prisma/adapter-pg");
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  const adapter = new PrismaPg(pool);
  prismaClientOptions = { adapter };
} else {
  const { PrismaBetterSqlite3 } = require("@prisma/adapter-better-sqlite3");
  const path = require("path");
  const dbPath = path.join(process.cwd(), "dev.db");
  const adapter = new PrismaBetterSqlite3({
    url: dbPath,
  });
  prismaClientOptions = { adapter };
}

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    ...prismaClientOptions,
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



