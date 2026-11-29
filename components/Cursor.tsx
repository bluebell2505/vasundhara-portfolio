"use client"
import { useEffect, useRef, useState } from "react"

export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null)
  const [hover, setHover] = useState(false)
  useEffect(() => {
  let x = -1, y = -1, cx = -80, cy = -80, raf = 0, queued = false
  const SEL = '[data-cursor="project"]'
  const check = () => {
    queued = false
    const el = document.elementFromPoint(x, y)
    setHover(!!el?.closest(SEL))
  }
  const move = (e: MouseEvent) => {
    x = e.clientX; y = e.clientY
    setHover(!!(e.target as HTMLElement).closest?.(SEL))
  }
  const onScroll = () => {
    if (!queued) { queued = true; requestAnimationFrame(check) }
  }
  const tick = () => {
    cx += (x - cx) * 0.3; cy += (y - cy) * 0.3
    if (ref.current) ref.current.style.transform = `translate(${cx}px,${cy}px)`
    raf = requestAnimationFrame(tick)
  }
  window.addEventListener("mousemove", move)
  window.addEventListener("scroll", onScroll, { passive: true })
  raf = requestAnimationFrame(tick)
  return () => {
    window.removeEventListener("mousemove", move)
    window.removeEventListener("scroll", onScroll)
    cancelAnimationFrame(raf)
  }
}, [])
  const s = hover ? 80 : 14
  return (
    <div ref={ref} className="cursor" aria-hidden style={{ position: "fixed", left: 0, top: 0, zIndex: 200, pointerEvents: "none", mixBlendMode: hover ? "normal" : "difference" }}>
      <div style={{ width: s, height: s, marginLeft: -s / 2, marginTop: -s / 2, borderRadius: "50%", background: hover ? "#00D0F0" : "#fff", transition: "width .25s, height .25s, margin .25s, background .2s" }} />
    </div>
  )
}
