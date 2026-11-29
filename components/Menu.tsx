"use client"
import { useState } from "react"
import Link from "next/link"
import { mono } from "@/lib/ui"
import { site } from "@/lib/projects"

const LINKS = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Highlights", href: "/#highlights" },
  { label: "Contact", href: "/#contact" },
]

export default function Menu() {
  const [open, setOpen] = useState(false)
  return (
    <>
      {open && (
        <nav style={{ position: "fixed", inset: 0, zIndex: 80, background: "#0E0E0E", display: "flex", flexDirection: "column", justifyContent: "center", padding: 30, gap: 4 }}>
          {LINKS.map((l) => (
            <Link key={l.label} href={l.href} onClick={() => setOpen(false)} className="lnk"
              style={{ fontWeight: 900, fontSize: "9vw", lineHeight: 0.95, letterSpacing: "-0.045em", textTransform: "uppercase", color: "#FF2B0A" }}>
              {l.label}
            </Link>
          ))}
          <div style={{ marginTop: 40, display: "flex", gap: 24, fontFamily: mono, fontSize: 12, letterSpacing: "0.05em", textTransform: "uppercase", color: "#EDEBE6" }}>
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="lnk">GitHub ↗</a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="lnk">LinkedIn ↗</a>
          </div>
        </nav>
      )}
      <button onClick={() => setOpen(!open)} aria-label="Toggle menu"
        style={{ position: "fixed", top: 24, right: 24, zIndex: 90, padding: "14px 22px", borderRadius: 999, background: "transparent", border: "1px solid #fff", color: "#fff", mixBlendMode: "difference", fontFamily: mono, fontSize: 12, letterSpacing: "0.05em", textTransform: "uppercase" }}>
        {open ? "Close ×" : "Menu +"}
      </button>
    </>
  )
}
