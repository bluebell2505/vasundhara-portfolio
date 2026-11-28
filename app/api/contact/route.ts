import { NextResponse } from "next/server"

export async function POST(req: Request) {
  const b = await req.json().catch(() => null)
  if (!b || typeof b !== "object") return NextResponse.json({ error: "Invalid request." }, { status: 400 })
  if (b.website) return NextResponse.json({ ok: true }) // honeypot: bots fill this hidden field

  const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "")
  const name = clean(b.name, 200), email = clean(b.email, 200), project = clean(b.project, 200), message = clean(b.message, 4000)
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: "Please fill in your name, a valid email and a message." }, { status: 400 })

  const url = process.env.GOOGLE_SCRIPT_URL
  if (!url) return NextResponse.json({ error: "The contact form isn’t configured yet." }, { status: 500 })

  try {
    const r = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ secret: process.env.GOOGLE_SCRIPT_SECRET, name, email, project, message }),
      redirect: "follow",
    })
    const j = await r.json().catch(() => null)
    if (!r.ok || !j?.ok) throw new Error("upstream")
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: "Couldn’t send your message. Please email me directly." }, { status: 502 })
  }
}
