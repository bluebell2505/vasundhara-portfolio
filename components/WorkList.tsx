"use client"
import { RevealText } from "./Reveal"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { projects } from "@/lib/projects"
import { BG, giant, micro } from "@/lib/ui"
import ProjectImg from "./ProjectImg"

export default function WorkList() {
  const cats = ["All", ...Array.from(new Set(projects.map((p) => p.category)))]
  const [cat, setCat] = useState("All")
  const [active, setActive] = useState<number | null>(null)
  const pv = useRef<HTMLDivElement>(null)

  useEffect(() => {
  let x = -1, y = -1, cx = 0, cy = 0, raf = 0, queued = false
  const check = () => {
    queued = false
    const row = document.elementFromPoint(x, y)?.closest<HTMLElement>("[data-idx]")
    setActive(row ? Number(row.dataset.idx) : null)
  }
  const move = (e: MouseEvent) => { x = e.clientX; y = e.clientY }
  const onScroll = () => {
    if (!queued) { queued = true; requestAnimationFrame(check) }
  }
  const tick = () => {
    cx += (x - cx) * 0.25; cy += (y - cy) * 0.25
    if (pv.current) pv.current.style.transform = `translate(${cx + 48}px,${cy - 157}px)`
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

  const list = projects.filter((p) => cat === "All" || p.category === cat)
  const current = active !== null ? projects[active] : null

  return (
    <section id="work" style={{ background: BG, color: "#EDEBE6", padding: "30px 30px 120px", minHeight: "100vh" }}>
      <div style={{ ...giant, fontSize: "27.5vw", marginLeft: -8, marginBottom: "5vw" }}><RevealText text="Work" by="char" stagger={0.09} /></div>
      <div className="pills" style={micro}>
        {cats.map((c) => (
          <button key={c} className={"pill" + (c === cat ? " on" : "")} onClick={() => setCat(c)} style={{ font: "inherit", letterSpacing: "inherit", textTransform: "inherit" }}>{c}</button>
        ))}
      </div>
      <div style={{ borderBottom: "1px solid rgba(237,235,230,.22)" }}>
        {list.map((p) => (
          <Link key={p.slug} href={"/work/" + p.slug} className="row" data-cursor="project" data-idx={projects.indexOf(p)}
            onMouseEnter={() => setActive(projects.indexOf(p))} onMouseLeave={() => setActive(null)}>
            <span style={micro}>{String(projects.indexOf(p) + 1).padStart(2, "0")}</span>
            <span style={{ fontWeight: 800, fontSize: "clamp(26px,2.3vw,44px)", letterSpacing: "-0.04em", textTransform: "uppercase", lineHeight: 1 }}>{p.name}</span>
            <span className="cat" style={micro}>{p.category}</span>
            <span className="st" style={micro}><span>{p.status}</span><i className="dot" /></span>
          </Link>
        ))}
      </div>
      <div ref={pv} aria-hidden style={{ position: "fixed", left: 0, top: 0, width: 250, height: 314, zIndex: 50, pointerEvents: "none" }}>
        <div style={{ width: "100%", height: "100%", opacity: current ? 1 : 0, transform: current ? "scale(1)" : "scale(.92)", transition: "opacity .2s, transform .25s" }}>
          {current && <ProjectImg src={current.preview} tone={active ?? 0} />}
        </div>
      </div>
    </section>
  )
}
