import type { CSSProperties } from "react"

export const ACCENT = "#FF2B0A"
export const INK = "#EDEBE6"
export const BG = "#060606"
export const mono = "var(--font-mono), ui-monospace, monospace"
export const micro: CSSProperties = { fontFamily: mono, fontSize: 12, lineHeight: 1.6, letterSpacing: "0.05em", textTransform: "uppercase", margin: 0 }
export const giant: CSSProperties = { margin: 0, fontWeight: 900, lineHeight: 0.8, letterSpacing: "-0.045em", textTransform: "uppercase", color: ACCENT, whiteSpace: "nowrap" }
