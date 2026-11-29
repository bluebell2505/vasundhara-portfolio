"use client"
import * as React from "react"
import { useEffect, useRef, useState } from "react"
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion"
import { site } from "@/lib/projects"

const TONES = [
  "linear-gradient(160deg,#27352f 0%,#0c110f 100%)",
  "linear-gradient(200deg,#4b5b57 0%,#161c1b 100%)",
  "linear-gradient(150deg,#1a201e 0%,#5e6e69 120%)",
  "linear-gradient(180deg,#3b2620 0%,#120b09 100%)",
  "linear-gradient(210deg,#2d3236 0%,#0d0f10 100%)",
  "linear-gradient(170deg,#6c7a74 0%,#1d2422 100%)",
]
const GOLDEN = 2.399963
const pad = (n: number) => (n < 10 ? "0" + n : "" + n)
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
const smooth01 = (t: number) => t * t * (3 - 2 * t)

type Size = { w: number; h: number }

function Card({ i, cam, gap, start, size, src, ink, mono }: { i: number; cam: any; gap: number; start: number; size: Size; src?: string; ink: string; mono: string }) {
  const a = i * GOLDEN
  const landscape = i % 3 === 0
  const k = size.w < 720 ? 2.1 : 1
  const w = size.w * (landscape ? 0.27 : 0.19) * k
  const h = landscape ? w * 0.68 : w * 1.3
  const z = useTransform(cam, (c: number) => c - i * gap - start)
  const opacity = useTransform(z, [-3400, -2300, 450, 800], [0, 1, 1, 0])
  const [show, setShow] = useState(i < 4)
  const [broken, setBroken] = useState(false)
  useMotionValueEvent(z, "change", (v: number) => { if (!show && v > -4600) setShow(true) })
  const amp = 6 + (i % 4) * 2
  const tilt = 0.5 + (i % 3) * 0.2
  const dur = 6 + (i % 5) * 1.3
  return (
    <motion.div
      style={{
        position: "absolute", left: "50%", top: "50%", width: w, height: h, marginLeft: -w / 2, marginTop: -h / 2,
        x: Math.cos(a) * size.w * 0.36, y: Math.sin(a) * size.h * 0.32, z, opacity, willChange: "transform, opacity",
      }}
    >
      <div
        className="sbt-float"
        style={{
          position: "relative", width: "100%", height: "100%", overflow: "hidden", background: TONES[i % TONES.length],
          animation: `sbtFloat ${dur.toFixed(2)}s ease-in-out ${(-((i * 1.7) % dur)).toFixed(2)}s infinite`,
          ...({ "--a": amp + "px", "--t": tilt + "deg" } as React.CSSProperties),
        }}
      >
        {show && src && !broken ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt="" decoding="async" loading={i < 2 ? "eager" : "lazy"} onError={() => setBroken(true)}
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        ) : null}
        <span style={{ position: "absolute", left: 8, top: 8, fontFamily: mono, fontSize: 10, letterSpacing: "0.06em", color: ink }}>{"(" + pad(i + 1) + ")"}</span>
      </div>
    </motion.div>
  )
}

export default function Tunnel({ images }: { images: string[] }) {
  const wordmark = "Vasundhara"
  const blurb = "AI Engineer / Software Engineer. I build LLM applications, agentic workflows and practical software systems."
  const location = "Pune, India / 2026"
  const coordinates = "AI / Software / Research"
  const layers = 6, scrollLength = 500, W = 11.4
  const accent = "#FF2B0A", ink = "#EDEBE6", bg = "#0E0E0E", endColor = "#EDEBE6"
  const monoFont = "var(--font-mono), ui-monospace, monospace"
  const displayFont = "var(--font-archivo), 'Helvetica Neue', Arial, sans-serif"

  const rootRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState<Size>({ w: 1440, h: 900 })

  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    const update = () => { const r = el.getBoundingClientRect(); if (r.width && r.height) setSize({ w: r.width, h: r.height }) }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const { scrollYProgress } = useScroll({ target: rootRef, offset: ["start start", "end end"] })
  const smooth = useSpring(scrollYProgress, { stiffness: 70, damping: 26, mass: 0.7, restDelta: 0.00005 })
  const reduce = useReducedMotion()
  const p = reduce ? scrollYProgress : smooth

  const count = images.length
  const gap = 700, start = 1000
  const total = (count - 1) * gap + start + 800
  const cam = useTransform(p, (v: number) => v * total)

  const oculusScale = useTransform(p, [0, 0.75, 1], [0.5, 1.4, 40])
  const oculusOpacity = useTransform(p, [0, 0.8, 1], [0, 0, 1])
  const endOpacity = useTransform(p, [0.86, 0.99], [0, 1])
  const blurAt = (v: number, max: number, from: number, span: number) => {
    const t = smooth01(clamp((v - from) / span, 0, 1))
    return t < 0.01 ? "none" : "blur(" + (t * max).toFixed(2) + "px)"
  }
  const wordBlur = useTransform(p, (v: number) => (v > 0.13 ? "none" : blurAt(v, 20, 0, 0.11)))
  const wordDisplay = useTransform(p, (v: number) => (v > 0.14 ? "none" : "flex"))
  const metaVisibility = useTransform(p, (v: number) => (v > 0.15 ? "hidden" : "visible"))
  const wordScale = useTransform(p, (v: number) => Math.pow(5, clamp(v / 0.14, 0, 1)))
  const wordOpacity = useTransform(p, (v: number) => 1 - smooth01(clamp((v - 0.035) / 0.105, 0, 1)))
  const blurbOpacity = useTransform(p, (v: number) => 1 - smooth01(clamp((v - 0.02) / 0.12, 0, 1)))
  const hintOpacity = useTransform(p, (v: number) => 1 - smooth01(clamp(v / 0.05, 0, 1)))
  const layerLabel = useTransform(p, (v: number) => "LAYER " + pad(clamp(Math.floor(v * layers) + 1, 1, layers)) + " / " + pad(layers))

  const micro: React.CSSProperties = { fontFamily: monoFont, fontSize: 11, lineHeight: 1.45, letterSpacing: "0.05em", textTransform: "uppercase", color: ink, margin: 0 }
  const Wm = W * 0.93
  const css =
    `.sbt-stage{height:100vh;height:100svh}` +
    `.sbt-wmwrap{padding:${(W * 0.3).toFixed(3)}vw 0;bottom:calc(0px - ${(W * 0.3).toFixed(3)}vw)}.sbt-h1{font-size:${W}vw}.sbt-ov{padding:24px}` +
    `.sbt-blurb{left:24px;bottom:calc(${(W * 0.8).toFixed(3)}vw + 28px);max-width:320px}.sbt-hint{right:24px;top:50%}.sbt-loc{display:block;bottom:calc(${(W * 0.8).toFixed(3)}vw + 28px)}` +
    `@keyframes sbtFloat{0%,100%{transform:translate3d(0,0,0) rotate(0deg)}25%{transform:translate3d(calc(var(--a) * 0.5),calc(var(--a) * -1),0) rotate(var(--t))}50%{transform:translate3d(0,0,0) rotate(0deg)}75%{transform:translate3d(calc(var(--a) * -0.5),calc(var(--a) * 0.6),0) rotate(calc(var(--t) * -1))}}` +
    `@media (prefers-reduced-motion:reduce){.sbt-float{animation:none!important}}` +
    `@media (max-width:719px){.sbt-root{height:400vh !important}.sbt-wmwrap{padding:${(Wm * 0.3).toFixed(3)}vw 0;bottom:calc(20px - ${(Wm * 0.3).toFixed(3)}vw)}.sbt-h1{font-size:${Wm}vw}.sbt-ov{padding:20px}` +
    `.sbt-blurb{left:20px;bottom:calc(${(Wm * 0.8).toFixed(3)}vw + 48px);max-width:min(250px, calc(100vw - 110px))}.sbt-hint{right:20px;top:auto;bottom:calc(${(Wm * 0.8).toFixed(3)}vw + 48px)}.sbt-loc{display:none}}`
  const compact = size.w < 720
  const oculusW = size.w * (compact ? 0.55 : 0.36)
  const oculusH = oculusW * (compact ? 0.7 : 0.34)

  return (
    <div ref={rootRef} className="sbt-root" style={{ position: "relative", width: "100%", height: scrollLength + "vh", background: bg }}>
      <style>{css}</style>
      <div ref={stageRef} className="sbt-stage" style={{ position: "sticky", top: 0, width: "100%", overflowX: "clip", background: bg }}>
        <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
          <motion.div
            style={{
              position: "absolute", left: "50%", top: "50%", width: oculusW, height: oculusH, marginLeft: -oculusW / 2,
              marginTop: -oculusH / 2 - size.h * 0.05, borderRadius: "50%",
              background: "radial-gradient(ellipse at center, #eef0ee 0%, #9aa7a3 45%, rgba(154,167,163,0) 72%)",
              scale: oculusScale, opacity: oculusOpacity,
            }}
          />
          <div style={{ position: "absolute", inset: 0, perspective: 1000, perspectiveOrigin: "50% 48%" }}>
            <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d" }}>
              {images.map((src, i) => (
                <Card key={i} i={i} cam={cam} gap={gap} start={start} size={size} src={src} ink={ink} mono={monoFont} />
              ))}
            </div>
          </div>
        </div>

        <motion.div className="sbt-wmwrap" style={{ position: "absolute", left: 0, right: 0, display: wordDisplay, justifyContent: "center", filter: wordBlur, pointerEvents: "none" }}>
          <motion.div style={{ scale: wordScale, opacity: wordOpacity, transformOrigin: "50% 60%" }}>
            <h1
              className="sbt-h1"
              style={{
                margin: 0, position: "relative", display: "inline-block", fontFamily: displayFont, fontWeight: 900, lineHeight: 0.78,
                letterSpacing: "-0.045em", textTransform: "uppercase", color: accent, whiteSpace: "nowrap", marginBottom: "-0.02em",
              }}
            >
              {wordmark}
              <span style={{ position: "absolute", left: "100%", top: "0.04em", marginLeft: "0.04em", fontSize: "0.13em", letterSpacing: 0, lineHeight: 1 }}>™</span>
            </h1>
          </motion.div>
        </motion.div>

        <div className="sbt-ov" style={{ position: "absolute", inset: 0, pointerEvents: "none", mixBlendMode: "difference" }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <motion.p style={micro}>{layerLabel}</motion.p>
          </div>
          <motion.p className="sbt-blurb" style={{ ...micro, position: "absolute", opacity: blurbOpacity, visibility: metaVisibility }}>{blurb}</motion.p>
          <motion.p className="sbt-hint" style={{ ...micro, position: "absolute", opacity: hintOpacity }}>(Scroll)</motion.p>
          <motion.p className="sbt-loc" style={{ ...micro, position: "absolute", right: 24, textAlign: "right", opacity: blurbOpacity, visibility: metaVisibility }}>
            {location}<br />{coordinates}
          </motion.p>
        </div>
        <motion.div
          style={{ position: "absolute", top: compact ? 20 : 24, left: compact ? 20 : 24, display: "flex", gap: 18, opacity: blurbOpacity, visibility: metaVisibility, zIndex: 5 }}
        >
          {[["GitHub", site.github], ["LinkedIn", site.linkedin]].map(([label, href]) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="lnk" style={{ ...micro, color: accent }}>
              {label} ↗
            </a>
          ))}
        </motion.div>
        <motion.div style={{ position: "absolute", inset: 0, background: endColor, opacity: endOpacity, pointerEvents: "none" }} />
      </div>
    </div>
  )
}
