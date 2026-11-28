"use client"
import { useEffect, useRef, useState } from "react"

export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null)
  const [hover, setHover] = useState(false)
  useEffect(() => {
    let x = -80, y = -80, cx = x, cy = y, raf = 0
    const move = (e: MouseEvent) => { x = e.clientX; y = e.clientY }
    const over = (e: MouseEvent) => setHover(!!(e.target as HTMLElement).closest?.('[data-cursor="project"]'))
    const tick = () => {
      cx += (x - cx) * 0.2; cy += (y - cy) * 0.2
      if (ref.current) ref.current.style.transform = `translate(${cx}px,${cy}px)`
      raf = requestAnimationFrame(tick)
    }
    window.addEventListener("mousemove", move)
    window.addEventListener("mouseover", over)
    raf = requestAnimationFrame(tick)
    return () => { window.removeEventListener("mousemove", move); window.removeEventListener("mouseover", over); cancelAnimationFrame(raf) }
  }, [])
  const s = hover ? 80 : 14
  return (
    <div ref={ref} className="cursor" aria-hidden style={{ position: "fixed", left: 0, top: 0, zIndex: 200, pointerEvents: "none", mixBlendMode: hover ? "normal" : "difference" }}>
      <div style={{ width: s, height: s, marginLeft: -s / 2, marginTop: -s / 2, borderRadius: "50%", background: hover ? "#00D0F0" : "#fff", transition: "width .25s, height .25s, margin .25s, background .2s" }} />
    </div>
  )
}
