import { PrismaClient } from "@prisma/client"

declare global {
  var __portsecPrisma: PrismaClient | undefined
}

export function getPrisma() {
  if (!process.env.DATABASE_URL) {
    return null
  }

  if (!globalThis.__portsecPrisma) {
    globalThis.__portsecPrisma = new PrismaClient({
      log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"]
    })
  }

  return globalThis.__portsecPrisma
}
