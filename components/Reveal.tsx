"use client"
import { Fragment, useRef } from "react"
import type { CSSProperties, ReactNode } from "react"
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion"
import type { MotionValue } from "framer-motion"

const EASE = [0.76, 0, 0.24, 1] as const

/** Words (or characters) slide up out of a mask when the heading scrolls into view. */
export function RevealText({ text, by = "word", delay = 0, stagger }: { text: string; by?: "word" | "char"; delay?: number; stagger?: number }) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "0px 0px -5% 0px" })
  if (reduce) return <>{text}</>
  const parts = by === "char" ? Array.from(text) : text.split(" ")
  const step = stagger ?? (by === "char" ? 0.045 : 0.07)
  return (
    <span ref={ref} aria-label={text}>
      {parts.map((p, i) => (
        <Fragment key={i}>
          <span aria-hidden style={{ display: "inline-block", overflow: "hidden", verticalAlign: "top", padding: "0 0.04em 0.14em", margin: "0 -0.04em -0.14em" }}>
            <motion.span
              style={{ display: "inline-block" }}
              initial={{ y: "112%" }}
              animate={{ y: inView ? 0 : "112%" }}
              transition={{ duration: 0.95, ease: EASE, delay: delay + i * step }}
            >
              {p === " " ? "\u00a0" : p}
            </motion.span>
          </span>
          {by === "word" && i < parts.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  )
}

/** Block fades and rises into place once, when scrolled into view. */
export function FadeUp({ children, delay = 0, y = 40, style }: { children: ReactNode; delay?: number; y?: number; style?: CSSProperties }) {
  const reduce = useReducedMotion()
  if (reduce) return <div style={style}>{children}</div>
  return (
    <motion.div
      style={style}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  )
}

function Word({ w, p, range }: { w: string; p: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(p, range, [0.16, 1])
  return (
    <>
      <motion.span style={{ opacity }}>{w}</motion.span>{" "}
    </>
  )
}

/** Words light up one by one as you scroll through the paragraph. */
export function ScrollFill({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 92%", "end 72%"] })
  if (reduce) return <>{text}</>
  const words = text.split(" ")
  return (
    <span ref={ref} style={{ display: "block" }}>
      {words.map((w, i) => (
        <Word key={i} w={w} p={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
      ))}
    </span>
  )
}
