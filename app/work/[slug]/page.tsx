import { RevealText } from "@/components/Reveal"
import Link from "next/link"
import { notFound } from "next/navigation"
import Nav from "@/components/Nav"
import Footer from "@/components/Footer"
import ProjectImg from "@/components/ProjectImg"
import { getProject, projects } from "@/lib/projects"
import { ACCENT, BG, giant, micro } from "@/lib/ui"

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const p = getProject(slug)
  return { title: p ? p.name + " — Vasundhara Dixit" : "Work" }
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const p = getProject(slug)
  if (!p) notFound()
  const label: React.CSSProperties = { ...micro, color: "#8a8883", marginBottom: 6 }
  return (
    <div style={{ background: BG, color: "#EDEBE6", minHeight: "100vh", position: "relative", paddingBottom: 30 }}>
      <Nav />
      <section style={{ padding: "190px 30px 0" }}>
        <Link href="/work" className="lnk" style={{ ...micro, color: ACCENT }}>← All work</Link>
        <h1 style={{ ...giant, fontSize: "11.8vw", margin: "5vw 0 4vw -4px" }}><RevealText text={p.name} by="char" /></h1>
        <div className="meta">
          <div><p style={label}>(Category)</p><p style={micro}>{p.category}</p></div>
          <div><p style={label}>(Status)</p><p style={micro}>{p.status}</p></div>
          <div><p style={label}>(Technologies)</p><p style={micro}>{p.technologies.join(", ")}</p></div>
          <div><p style={label}>(Project)</p><p style={micro}>{p.name}</p></div>
        </div>
      </section>

      <div style={{ margin: "40px 20px 0", aspectRatio: "2.2 / 1" }}><ProjectImg src={p.banner} fallback={p.cover} /></div>

      <section style={{ padding: "50px 20px 0" }}>
        <h2 style={{ margin: 0, fontWeight: 800, fontSize: "clamp(28px,3vw,52px)", lineHeight: 1.15, letterSpacing: "-0.045em", maxWidth: 1100 }}>{p.summary}</h2>
        {p.sections.map((s) => (
          <div key={s.heading} style={{ marginTop: 80 }}>
            <h3 style={{ margin: "0 0 24px", fontWeight: 800, fontSize: "clamp(24px,2.4vw,40px)", letterSpacing: "-0.045em" }}>{s.heading}</h3>
            {s.body.map((t, i) => (
              <p key={i} style={{ margin: "0 0 20px", fontSize: 19, lineHeight: 1.9, letterSpacing: "-0.02em", color: "#bdbab4", maxWidth: 880 }}>{t}</p>
            ))}
          </div>
        ))}
        {p.gallery.length > 0 && (
          <div className="gal" style={{ marginTop: 60 }}>
            {p.gallery.map((g, i) => (
              <div key={g} style={{ aspectRatio: "1 / 1.05" }}><ProjectImg src={g} tone={i} /></div>
            ))}
          </div>
        )}
      </section>
      <div style={{ height: 100 }} />
      <Footer />
    </div>
  )
}
