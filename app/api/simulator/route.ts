import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"
import { generateSimulatorAnswer } from "@/lib/simulator"

const schema = z.object({
  messages: z.array(
    z.object({
      role: z.enum(["user", "assistant"]),
      content: z.string().min(1)
    })
  )
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const data = schema.parse(body)
    const answer = await generateSimulatorAnswer(data.messages)
    return NextResponse.json({ ok: true, answer })
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Simulator error" },
      { status: 400 }
    )
  }
}
