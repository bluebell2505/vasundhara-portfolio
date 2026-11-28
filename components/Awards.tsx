import { content } from "@/lib/content"
import { BG, INK } from "@/lib/ui"
import AwardRow from "./AwardRow"
import { RevealText } from "./Reveal"
import SectionBar from "./SectionBar"

// true = dark section (keeps light/dark alternating: About light, Awards dark, Contact red)
const DARK = true

export default function Awards() {
  const { heading, items } = content.awards
  const ink = DARK ? INK : "#111"
  const line = DARK ? "rgba(237,235,230,.28)" : "#111"
  return (
    <section id="awards" style={{ background: DARK ? BG : INK, color: ink, padding: "24px 24px 110px" }}>
      <SectionBar l="(H)" c="Awards & certifications" r={"(" + String(items.length).padStart(2, "0") + ")"} color={ink} />
      <h2 style={{ margin: "70px 0 60px", fontWeight: 800, fontSize: "clamp(38px,6.2vw,120px)", lineHeight: 0.95, letterSpacing: "-0.055em" }}>
        <RevealText text={heading} />
      </h2>
      <div style={{ borderBottom: "1px solid " + line }}>
        {items.map((a, i) => (
          <AwardRow key={a.title} a={a} i={i} line={line} />
        ))}
      </div>
    </section>
  )
}