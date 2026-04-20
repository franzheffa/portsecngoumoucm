import { NextResponse } from "next/server"
import { getTrafficDashboardData } from "@/lib/traffic"

export const dynamic = "force-dynamic"

export async function GET() {
  const data = await getTrafficDashboardData()
  return NextResponse.json({ ok: true, ...data })
}
