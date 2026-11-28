import type { CSSProperties } from "react"
import { content, highlights } from "@/lib/content"
import { BG, INK, micro } from "@/lib/ui"
import ProjectImg from "./ProjectImg"
import SectionBar from "./SectionBar"
import { FadeUp, RevealText } from "./Reveal"

// Tilt, vertical offset and image shape for each card (cycles if you add more).
const LAYOUT = [
  { r: "-3deg", y: 40, ar: 1.1 },
  { r: "2deg", y: 0, ar: 0.95 },
  { r: "-1.5deg", y: 70, ar: 1.2 },
  { r: "2.5deg", y: 10, ar: 1 },
  { r: "-2deg", y: 60, ar: 1.15 },
  { r: "1.5deg", y: 20, ar: 0.9 },
]

export default function Highlights() {
  return (
    <section id="highlights" style={{ background: BG, color: INK, minHeight: "100vh", padding: "24px 24px 140px", overflow: "hidden" }}>
      <SectionBar l="(H)" c="Highlights" r={"(" + String(highlights.length).padStart(2, "0") + ")"} color={INK} />
      <h2 style={{ margin: "70px 0 36px", textAlign: "center", fontWeight: 800, fontSize: "clamp(38px,7vw,130px)", lineHeight: 0.95, letterSpacing: "-0.055em" }}>
        <RevealText text={content.highlights.heading} />
      </h2>
      <div style={{ textAlign: "center" }}>
        <span style={{ ...micro, display: "inline-block", background: INK, color: "#0a0a0a", borderRadius: 999, padding: "12px 22px" }}>Resume highlights</span>
      </div>

      <div className="hl-grid">
        {highlights.map((h, i) => {
          const L = LAYOUT[i % LAYOUT.length]
          return (
            <FadeUp key={h.slug} delay={(i % 3) * 0.1}>
              <article className="hl-card" style={{ "--r": L.r, "--y": L.y + "px", background: h.color, color: h.ink } as CSSProperties}>
                <p style={{ ...micro, fontSize: 11, opacity: 0.75, margin: 0 }}>{h.tag}</p>
                <h3 style={{ margin: "10px 0 12px", fontWeight: 800, fontSize: "clamp(26px,2.6vw,46px)", lineHeight: 0.98, letterSpacing: "-0.05em" }}>{h.title}</h3>
                <p style={{ margin: "0 0 22px", fontSize: 15, lineHeight: 1.4, opacity: 0.85 }}>{h.blurb}</p>
                <div style={{ aspectRatio: L.ar, borderRadius: 14, overflow: "hidden" }}>
                  <ProjectImg src={h.cover} tone={i} />
                </div>
              </article>
            </FadeUp>
          )
        })}
      </div>
    </section>
  )
}
