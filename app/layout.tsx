import type { Metadata } from "next"
import { Archivo, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import Cursor from "@/components/Cursor"
import Menu from "@/components/Menu"

const archivo = Archivo({ subsets: ["latin"], weight: ["400", "700", "800", "900"], variable: "--font-archivo" })
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" })

export const metadata: Metadata = {
  title: "Vasundhara Dixit — AI & Software Engineering",
  description: "AI engineer and software engineer based in Pune.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={archivo.variable + " " + mono.variable}>
      <body>
        <Cursor />
        <Menu />
        {children}
      </body>
    </html>
  )
}
