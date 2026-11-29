import { RevealText } from "./Reveal"
import { content } from "@/lib/content"
import { site } from "@/lib/projects"
import { ACCENT, micro } from "@/lib/ui"
import ContactForm from "./ContactForm"
import Footer from "./Footer"
import SectionBar from "./SectionBar"

export default function Contact() {
  const info = [
    { label: "(01) Based in", value: "Pune, Maharashtra, India" },
    { label: "(02) Get in touch", value: site.email, href: "mailto:" + site.email },
    { label: "(03) Focus", value: content.contact.focus, small: true },
  ]
  return (
    <section id="contact" style={{ background: ACCENT, color: "#0a0a0a", padding: "24px 24px 24px" }}>
      <SectionBar l="(J)" c="Contact" r="Pune, Maharashtra" color="#0a0a0a" />
      <h2 style={{ margin: "90px 0 70px", fontWeight: 900, fontSize: "clamp(52px,9.2vw,180px)", lineHeight: 0.9, letterSpacing: "-0.06em", maxWidth: "95%" }}><RevealText text={content.contact.heading} /></h2>
      <div className="cgrid">
        <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
          {info.map((r) => (
            <div key={r.label}>
              <p style={{ ...micro, fontSize: 11, opacity: 0.7, marginBottom: 8 }}>{r.label}</p>
              {r.href ? <a href={r.href} className="lnk" style={{ fontWeight: 800, fontSize: "clamp(22px,2.2vw,36px)", letterSpacing: "-0.04em" }}>{r.value}</a>
                : <p style={{ margin: 0, fontWeight: r.small ? 500 : 800, fontSize: r.small ? 20 : "clamp(22px,2.2vw,36px)", letterSpacing: "-0.03em", maxWidth: 420 }}>{r.value}</p>}
            </div>
          ))}
          <div>
            <p style={{ ...micro, fontSize: 11, opacity: 0.7, marginBottom: 8 }}>(04) Elsewhere</p>
            <div style={{ display: "flex", gap: 28, fontWeight: 800, fontSize: "clamp(22px,2.2vw,36px)", letterSpacing: "-0.04em" }}>
              <a href={site.github} target="_blank" rel="noopener noreferrer" className="lnk">GitHub ↗</a>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="lnk">LinkedIn ↗</a>
            </div>
          </div>
        </div>
        <ContactForm />
      </div>
      <div style={{ marginTop: 90 }}><Footer tone="red" /></div>
    </section>
  )
}
