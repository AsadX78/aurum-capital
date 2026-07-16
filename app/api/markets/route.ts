import { NextResponse } from "next/server"
import { assets } from "@/lib/data"

export async function GET() {
  const withJitter = assets.map((a) => ({
    ...a,
    price: +(a.price * (1 + (Math.random() - 0.5) * 0.004)).toFixed(a.price < 1 ? 4 : 2),
  }))
  return NextResponse.json({ updatedAt: new Date().toISOString(), assets: withJitter })
}
