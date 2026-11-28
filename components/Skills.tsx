import { RevealText } from "./Reveal"
import { content } from "@/lib/content"
import { INK, micro } from "@/lib/ui"
import SectionBar from "./SectionBar"

export default function Skills() {
  return (
    <section id="skills" style={{ background: INK, color: "#111", minHeight: "100vh", padding: "24px 24px 80px" }}>
      <SectionBar l="(D)" c="Technical skills" color="#111" />
      <div style={{ marginTop: 90, borderBottom: "1px solid #111" }}>
        {content.skills.map((s, i) => (
          <div key={s.name} className="srow" data-cursor="project">
            <span style={micro}>({String(i + 1).padStart(2, "0")})</span>
            <span style={{ fontWeight: 800, fontSize: "clamp(40px,7.2vw,140px)", lineHeight: 0.95, letterSpacing: "-0.05em", textTransform: "uppercase" }}><RevealText text={s.name} /></span>
            <span className="sd" style={{ ...micro, fontSize: 11 }}>{s.tools}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
