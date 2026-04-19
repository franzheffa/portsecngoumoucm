import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"
import { createUser, persistSession } from "@/lib/auth"

const registerSchema = z.object({
  name: z.string().min(3),
  organization: z.string().optional(),
  email: z.string().email(),
  password: z.string().min(8)
})

export async function POST(request: NextRequest) {
  try {
    const contentType = request.headers.get("content-type") || ""
    const payload =
      contentType.includes("application/json")
        ? await request.json()
        : Object.fromEntries((await request.formData()).entries())

    const data = registerSchema.parse(payload)
    const user = await createUser({
      email: data.email,
      name: data.name,
      password: data.password,
      organization: data.organization
    })

    await persistSession(user.id)

    if (contentType.includes("application/json")) {
      return NextResponse.json({ ok: true, userId: user.id })
    }

    return NextResponse.redirect(new URL("/dashboard", request.url))
  } catch (error) {
    const message = error instanceof Error ? error.message : "Inscription impossible."
    return NextResponse.json({ ok: false, error: message }, { status: 400 })
  }
}
