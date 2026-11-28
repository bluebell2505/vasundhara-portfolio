import Link from "next/link"
import { ACCENT } from "@/lib/ui"

export default function Nav() {
  return (
    <Link href="/" className="lnk" style={{ position: "absolute", top: 28, left: 30, zIndex: 5, color: ACCENT, fontWeight: 900, fontSize: 26, letterSpacing: "-0.04em", textTransform: "uppercase" }}>
      Vasundhara
    </Link>
  )
}
