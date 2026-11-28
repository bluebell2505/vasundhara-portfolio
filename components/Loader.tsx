"use client"
import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

const mono = "var(--font-mono), ui-monospace, monospace"
const micro: React.CSSProperties = { fontFamily: mono, fontSize: 12, letterSpacing: "0.05em", textTransform: "uppercase", margin: 0 }

export default function Loader() {
  const [n, setN] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    document.documentElement.classList.add("locked")
    const t0 = performance.now(), dur = 2600
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / dur)
      setN(Math.round((1 - Math.pow(1 - p, 2.2)) * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
      else setTimeout(() => { setDone(true); document.documentElement.classList.remove("locked") }, 350)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          style={{ position: "fixed", inset: 0, zIndex: 100, background: "#0E0E0E", color: "#EDEBE6", padding: 30 }}
        >
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <p style={micro}>Vasundhara Dixit</p>
            <p style={micro}>(Loading)</p>
          </div>
          <p style={{ ...micro, position: "absolute", left: 30, bottom: 56 }}>AI &amp; Software Engineering</p>
          <div style={{ position: "absolute", left: 30, right: 30, bottom: 30, height: 1, background: "rgba(237,235,230,.25)" }}>
            <div style={{ height: 1, width: n + "%", background: "#EDEBE6" }} />
          </div>
          <div
            style={{
              position: "absolute", right: 30, bottom: 44, fontFamily: "var(--font-archivo), sans-serif",
              fontWeight: 900, fontSize: "clamp(96px, 16vw, 240px)", lineHeight: 0.8, letterSpacing: "-0.04em", color: "#FF2B0A",
            }}
          >
            {String(n).padStart(3, "0")}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
