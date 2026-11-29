import { FadeUp, RevealText, ScrollFill } from "./Reveal"
import { content } from "@/lib/content"
import { projects } from "@/lib/projects"
import { ACCENT, INK, micro } from "@/lib/ui"
import ProjectImg from "./ProjectImg"
import SectionBar from "./SectionBar"

export default function About() {
  const a = content.about
  const delivered = String(projects.filter((p) => p.status.toLowerCase() !== "in progress").length).padStart(2, "0")
  return (
    <section id="about" style={{ background: INK, color: "#111", minHeight: "100vh", padding: "14px 24px 24px", display: "flex", flexDirection: "column" }}>
      <SectionBar l="(F)" c="About me" r="Pune, Maharashtra" color="#111" />
      <div className="about" style={{ flex: 1, marginTop: 70 }}>
        <div style={{ position: "relative", minHeight: 520 }}>
          <div style={{ position: "absolute", inset: 0 }}><ProjectImg src={a.image} style={{ objectPosition: "center 20%" }} /></div>
          <span style={{ ...micro, fontSize: 11, position: "absolute", right: 12, bottom: 14, color: "#EDEBE6" }}>{a.caption}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 40 }}>
          <div>
            <h2 style={{ margin: 0, fontWeight: 800, fontSize: "clamp(36px,3.7vw,72px)", lineHeight: 0.95, letterSpacing: "-0.055em" }}><RevealText text={a.heading} /></h2>
            <p style={{ margin: "40px 0 0", fontSize: 18, lineHeight: 1.45, maxWidth: 480, letterSpacing: "-0.01em" }}><ScrollFill text={a.text} /></p>
          </div>
          <div className="stats">
            {a.stats.map((s, i) => (
              <FadeUp key={s.label} delay={i * 0.12} style={{ borderLeft: "1px solid #111", paddingLeft: 16 }}>
                <div style={{ fontWeight: 900, fontSize: "clamp(44px,4.6vw,88px)", lineHeight: 1, letterSpacing: "-0.05em", color: s.red ? ACCENT : "#111" }}>{s.value === "auto" ? delivered : s.value}</div>
                <div style={{ ...micro, fontSize: 11, marginTop: 14 }}>{s.label}</div>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
