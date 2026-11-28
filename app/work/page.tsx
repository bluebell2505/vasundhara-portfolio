import { RevealText } from "@/components/Reveal"
import Link from "next/link"
import Nav from "@/components/Nav"
import Footer from "@/components/Footer"
import ProjectImg from "@/components/ProjectImg"
import { projects, site } from "@/lib/projects"
import { ACCENT, BG, giant, micro } from "@/lib/ui"

export const metadata = { title: "Work — Vasundhara Dixit" }

export default function WorkPage() {
  const featured = projects.find((p) => p.featured) ?? projects[0]
  const rest = projects.filter((p) => p !== featured)
  const n = String(projects.length).padStart(2, "0")
  return (
    <div style={{ background: BG, color: "#EDEBE6", minHeight: "100vh", position: "relative", paddingBottom: 30 }}>
      <Nav />
      <section style={{ padding: "190px 30px 0" }}>
        <Link href="/" className="lnk" style={{ ...micro, color: ACCENT }}>Home</Link>
        <div style={{ ...giant, fontSize: "27.5vw", margin: "4vw 0 3vw -8px" }}><RevealText text="Work" by="char" stagger={0.09} /></div>
        <p style={micro}>({n}) {site.workIntro}</p>
      </section>

      <section className="feat" style={{ padding: "60px 20px 0" }}>
        <Link href={"/work/" + featured.slug} data-cursor="project" style={{ aspectRatio: "1.06 / 1", display: "block" }}>
          <ProjectImg src={featured.cover} />
        </Link>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "0 10px" }}>
          <div style={{ ...micro, display: "flex", gap: 30, flexWrap: "wrap" }}>
            <span style={{ color: ACCENT }}>(Featured)</span><span>{featured.category}</span><span>{featured.status}</span>
          </div>
          <div>
            <div style={{ ...giant, fontSize: "8.4vw", marginBottom: 28 }}>{featured.name}</div>
            <p style={{ margin: 0, fontSize: "clamp(18px,1.9vw,30px)", lineHeight: 1.5, fontWeight: 500, letterSpacing: "-0.03em", color: "#bdbab4", maxWidth: 760 }}>{featured.summary}</p>
          </div>
          <Link href={"/work/" + featured.slug} className="lnk" style={{ ...micro, color: ACCENT }}>View project ↗</Link>
        </div>
      </section>

      <section className="grid2" style={{ padding: "60px 20px 0" }}>
        {rest.map((p, i) => (
          <Link key={p.slug} href={"/work/" + p.slug} data-cursor="project">
            <div style={{ aspectRatio: "1.08 / 1" }}><ProjectImg src={p.cover} tone={i + 1} /></div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 22 }}>
              <span style={{ fontWeight: 800, fontSize: "clamp(26px,2.4vw,42px)", letterSpacing: "-0.04em", textTransform: "uppercase" }}>{p.name}</span>
              <span style={micro}>{p.status}</span>
            </div>
            <p style={{ ...micro, color: ACCENT, marginTop: 14 }}>{p.category}</p>
          </Link>
        ))}
      </section>

      <section style={{ margin: "80px 20px 100px", background: ACCENT, color: "#0a0a0a", padding: "clamp(24px,4vw,64px)", display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 24, flexWrap: "wrap", minHeight: 320 }}>
        <h2 style={{ margin: 0, fontWeight: 800, fontSize: "clamp(40px,7vw,120px)", lineHeight: 0.9, letterSpacing: "-0.055em", maxWidth: "62%" }}>Have a project in mind?</h2>
        <a href={"mailto:" + site.email} className="lnk" style={{ ...micro, background: "#0a0a0a", color: "#EDEBE6", borderRadius: 999, padding: "20px 30px" }}>Start a conversation ↗</a>
      </section>
      <Footer />
    </div>
  )
}
