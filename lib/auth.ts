import { cookies } from "next/headers"
import { compare, hash } from "bcryptjs"
import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto"
import { getPrisma } from "@/lib/prisma"

const SESSION_COOKIE = "portsec_session"
const SESSION_TTL_MS = 1000 * 60 * 60 * 12

export type SessionUser = {
  id: string
  email: string
  name: string
  role: string
  organization: string | null
}

function getAuthSecret() {
  return process.env.AUTH_SECRET || "portsecngoumou-auth-secret"
}

function getFallbackCredentials() {
  return {
    email: (process.env.PORTSEC_ADMIN_EMAIL || "admin@portsecngoumou.cm").toLowerCase(),
    password: process.env.PORTSEC_ADMIN_PASSWORD || "ChangeMeNow123!",
    name: "PortSec Admin",
    role: "ADMIN",
    organization: "Port Sec de Ngoumou"
  }
}

function sign(value: string) {
  return createHmac("sha256", getAuthSecret()).update(value).digest("hex")
}

function createSignedSessionValue(user: SessionUser) {
  const payload = Buffer.from(
    JSON.stringify({
      ...user,
      issuedAt: Date.now()
    })
  ).toString("base64url")

  return `${payload}.${sign(payload)}`
}

function parseSignedSessionValue(raw: string | undefined): SessionUser | null {
  if (!raw) return null
  if (!raw.includes(".")) return null

  const [payload, signature] = raw.split(".")
  if (!payload || !signature) return null

  const expected = sign(payload)
  const left = Buffer.from(signature)
  const right = Buffer.from(expected)

  if (left.length !== right.length || !timingSafeEqual(left, right)) {
    return null
  }

  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as SessionUser & { issuedAt: number }
    if (Date.now() - parsed.issuedAt > SESSION_TTL_MS) {
      return null
    }

    return {
      id: parsed.id,
      email: parsed.email,
      name: parsed.name,
      role: parsed.role,
      organization: parsed.organization
    }
  } catch {
    return null
  }
}

function hashToken(token: string) {
  return createHash("sha256").update(`${getAuthSecret()}:${token}`).digest("hex")
}

export async function ensureAdminUser() {
  const prisma = getPrisma()
  if (!prisma) return null

  const email = (process.env.PORTSEC_ADMIN_EMAIL || "admin@portsecngoumou.cm").toLowerCase()
  const password = process.env.PORTSEC_ADMIN_PASSWORD || "ChangeMeNow123!"
  const existing = await prisma.user.findUnique({ where: { email } })

  if (existing) {
    return existing
  }

  return prisma.user.create({
    data: {
      email,
      name: "PortSec Admin",
      passwordHash: await hash(password, 12),
      role: "ADMIN",
      organization: "Port Sec de Ngoumou"
    }
  })
}

export async function createUser(data: {
  email: string
  name: string
  password: string
  organization?: string
}) {
  const prisma = getPrisma()
  if (!prisma) {
    throw new Error("DATABASE_URL manquante. Prisma n'est pas configure.")
  }

  await ensureAdminUser()

  const email = data.email.trim().toLowerCase()
  const existing = await prisma.user.findUnique({ where: { email } })
  if (existing) {
    throw new Error("Un compte existe deja avec cet email.")
  }

  return prisma.user.create({
    data: {
      email,
      name: data.name.trim(),
      passwordHash: await hash(data.password, 12),
      role: "INVESTOR",
      organization: data.organization?.trim() || null
    }
  })
}

export async function authenticateUser(email: string, password: string) {
  const prisma = getPrisma()
  if (!prisma) {
    const fallback = getFallbackCredentials()
    if (email.trim().toLowerCase() === fallback.email && password === fallback.password) {
      return {
        id: "fallback-admin",
        email: fallback.email,
        name: fallback.name,
        role: fallback.role,
        organization: fallback.organization
      }
    }
    return null
  }

  await ensureAdminUser()

  const user = await prisma.user.findUnique({
    where: { email: email.trim().toLowerCase() }
  })

  if (!user) {
    return null
  }

  const valid = await compare(password, user.passwordHash)
  if (!valid) {
    return null
  }

  return user
}

export async function persistSession(userId: string) {
  const prisma = getPrisma()
  const store = await cookies()

  if (!prisma) {
    const fallback = getFallbackCredentials()
    store.set(
      SESSION_COOKIE,
      createSignedSessionValue({
        id: "fallback-admin",
        email: fallback.email,
        name: fallback.name,
        role: fallback.role,
        organization: fallback.organization
      }),
      {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: SESSION_TTL_MS / 1000
      }
    )
    return
  }

  const token = randomBytes(24).toString("hex")
  await prisma.session.create({
    data: {
      tokenHash: hashToken(token),
      userId,
      expiresAt: new Date(Date.now() + SESSION_TTL_MS)
    }
  })

  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_MS / 1000
  })
}

export async function clearSession() {
  const prisma = getPrisma()
  const store = await cookies()
  const token = store.get(SESSION_COOKIE)?.value

  if (prisma && token) {
    await prisma.session.deleteMany({
      where: { tokenHash: hashToken(token) }
    })
  }

  store.delete(SESSION_COOKIE)
}

export async function getSessionUser(): Promise<SessionUser | null> {
  const prisma = getPrisma()
  const store = await cookies()
  const token = store.get(SESSION_COOKIE)?.value

  if (!token) {
    return null
  }

  if (!prisma) {
    return parseSignedSessionValue(token)
  }

  const session = await prisma.session.findUnique({
    where: { tokenHash: hashToken(token) },
    include: { user: true }
  })

  if (!session || session.expiresAt.getTime() <= Date.now()) {
    return null
  }

  return {
    id: session.user.id,
    email: session.user.email,
    name: session.user.name,
    role: session.user.role,
    organization: session.user.organization
  }
}
