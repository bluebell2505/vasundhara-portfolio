"use client"
import { RevealText } from "@/components/Reveal"
const mono = "var(--font-mono), ui-monospace, monospace"
const micro: React.CSSProperties = { fontFamily: mono, fontSize: 12, lineHeight: 1.6, letterSpacing: "0.05em", textTransform: "uppercase", margin: 0, maxWidth: 480 }

export default function Intro() {
  return (
    <section
      id="introduction"
      style={{ minHeight: "100vh", background: "#EDEBE6", color: "#111", padding: 24, display: "flex", flexDirection: "column", justifyContent: "space-between" }}
    >
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <p style={micro}>(B)</p>
        <p style={micro}>Introduction</p>
        <p style={{ ...micro, textAlign: "right" }}>Layer 01 / 06</p>
      </div>
      <h2 style={{ margin: 0, fontWeight: 800, fontSize: "clamp(44px, 8.6vw, 150px)", lineHeight: 0.92, letterSpacing: "-0.055em" }}>
        <RevealText text="I build intelligent systems that solve real problems." />
      </h2>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 32, flexWrap: "wrap" }}>
        <p style={micro}>
          I’m Vasundhara Dixit, an AI and software engineer based in Pune. I build LLM applications, agentic workflows and reliable
          software, from codebase intelligence to memory-constrained systems.
        </p>
        <p style={{ ...micro, textAlign: "right", maxWidth: "none" }}>(01) Agentic AI / (02) Software / (03) MLOps / (04) Systems</p>
      </div>
    </section>
  )
}
