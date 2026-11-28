"use client"
import { motion, useReducedMotion } from "framer-motion"
import { ACCENT, micro } from "@/lib/ui"
import { RevealText, ScrollFill } from "./Reveal"

const EASE = [0.76, 0, 0.24, 1] as const
const VIEW = { once: true, margin: "0px 0px -8% 0px" }

type Award = { type: string; title: string; text: string; year: string }

export default function AwardRow({ a, i, line }: { a: Award; i: number; line: string }) {
  const reduce = useReducedMotion()
  const fade = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 }, viewport: VIEW, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const, delay } }

  return (
    <div style={{ position: "relative" }}>
      {/* divider line draws in from the left */}
      <motion.div
        aria-hidden
        style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: line, transformOrigin: "left" }}
        {...(reduce ? {} : { initial: { scaleX: 0 }, whileInView: { scaleX: 1 }, viewport: VIEW, transition: { duration: 1.1, ease: EASE, delay: i * 0.05 } })}
      />
      <div className="arow">
        <span style={{ ...micro, fontSize: 11, color: ACCENT }}>
          <motion.span {...fade(0.15)} style={{ display: "inline-block" }}>({a.type})</motion.span>
        </span>
        <h3 style={{ margin: 0, fontWeight: 800, fontSize: "clamp(22px,2.2vw,38px)", lineHeight: 1.02, letterSpacing: "-0.045em" }}>
          <RevealText text={a.title} delay={0.2} />
        </h3>
        <p style={{ margin: 0, fontSize: 16, lineHeight: 1.5, maxWidth: 480 }}>
          <ScrollFill text={a.text} />
        </p>
        <span className="ayear" style={{ ...micro, fontSize: 11 }}>
          <motion.span {...fade(0.35)} style={{ display: "inline-block" }}>{a.year}</motion.span>
        </span>
      </div>
    </div>
  )
}