import { RevealText } from "./Reveal"
import { site } from "@/lib/projects"
import { ACCENT, giant, micro } from "@/lib/ui"

export default function Footer({ tone = "dark" }: { tone?: "dark" | "red" }) {
  const red = tone === "red"
  const ink = red ? "#0a0a0a" : "#EDEBE6"
  return (
    <footer style={{ borderTop: "1px solid " + (red ? "rgba(10,10,10,.4)" : "rgba(237,235,230,.22)"), margin: red ? 0 : "0 30px", paddingTop: 30, color: ink }}>
      <div style={{ ...micro, display: "flex", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
        <span>©{site.year} {site.name}</span>
        <span>{site.location}</span>
        <a href={"mailto:" + site.email} className="lnk">{site.email}</a>
      </div>
      <div style={{ ...micro, display: "flex", gap: 24, marginTop: 14 }}>
        <a href={site.github} target="_blank" rel="noopener noreferrer" className="lnk">GitHub ↗</a>
        <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="lnk">LinkedIn ↗</a>
      </div>
      <div style={{ ...giant, color: red ? "#0a0a0a" : ACCENT, fontSize: red ? "13vw" : "11.4vw", margin: "36px 0 -1vw", paddingBottom: "1vw" }}><RevealText text="Vasundhara" by="char" /></div>
    </footer>
  )
}
