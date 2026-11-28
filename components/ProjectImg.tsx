"use client"
import { useEffect, useState } from "react"
import type { CSSProperties } from "react"

const TONES = ["linear-gradient(160deg,#27352f,#0c110f)", "linear-gradient(200deg,#4b5b57,#161c1b)", "linear-gradient(180deg,#3b2620,#120b09)"]

export default function ProjectImg({ src, fallback, tone = 0, style }: { src?: string; fallback?: string; tone?: number; style?: CSSProperties }) {
  const [current, setCurrent] = useState(src)
  const [bad, setBad] = useState(false)
  useEffect(() => { setCurrent(src); setBad(false) }, [src])
  const base: CSSProperties = { width: "100%", height: "100%", display: "block", objectFit: "cover", ...style }
  if (!current || bad) return <div style={{ ...base, background: TONES[tone % TONES.length] }} />
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={current} alt="" onError={() => (fallback && current !== fallback ? setCurrent(fallback) : setBad(true))} style={base} />
}