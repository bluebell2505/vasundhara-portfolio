import { RevealText, ScrollFill } from "./Reveal"
import { content } from "@/lib/content"
import { ACCENT, BG, INK, micro } from "@/lib/ui"
import SectionBar from "./SectionBar"

export default function Experience() {
  const { heading, items } = content.experience
  return (
    <section id="experience" style={{ background: BG, color: INK, minHeight: "100vh", padding: "24px 24px 100px" }}>
      <SectionBar l="(G)" c="Experience" r={"(" + String(items.length).padStart(2, "0") + ")"} color={INK} />
      <h2 style={{ margin: "70px 0 70px", fontWeight: 800, fontSize: "clamp(40px,6.2vw,120px)", lineHeight: 0.95, letterSpacing: "-0.055em" }}><RevealText text={heading} /></h2>
      <div style={{ borderTop: "1px solid rgba(237,235,230,.2)" }}>
        {items.map((e, i) => (
          <div key={e.company} className="erow">
            <span style={{ ...micro, fontSize: 11, color: ACCENT }}>({String(i + 1).padStart(2, "0")})</span>
            <p style={{ margin: 0, fontWeight: 800, fontSize: "clamp(24px,2.9vw,52px)", lineHeight: 1.05, letterSpacing: "-0.045em" }}><ScrollFill text={e.text} /></p>
            <div style={{ ...micro, fontSize: 11 }}>
              <div style={{ color: ACCENT, fontWeight: 700 }}>{e.company}</div>
              <div style={{ color: "#8a8883" }}>{e.role}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
