import { micro } from "@/lib/ui"

export default function SectionBar({ l, c, r = "", color }: { l: string; c: string; r?: string; color: string }) {
  return (
    <div style={{ ...micro, color, display: "grid", gridTemplateColumns: "1fr auto 1fr" }}>
      <span>{l}</span>
      <span>{c}</span>
      <span className="sb-r" style={{ textAlign: "right" }}>{r}</span>
    </div>
  )
}
