import { NextResponse } from "next/server"

export async function GET() {
  return NextResponse.json({
    ok: true,
    mode: "custom-auth",
    message: "This project uses production custom auth backed by Prisma sessions."
  })
}

export async function POST() {
  return NextResponse.json({
    ok: true,
    mode: "custom-auth"
  })
}
