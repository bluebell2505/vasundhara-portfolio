"use client"
import { useState } from "react"
import { micro } from "@/lib/ui"

const FIELDS = [
  { name: "name", label: "(01) Name", ph: "Your name", type: "text" },
  { name: "email", label: "(02) Email", ph: "you@example.com", type: "email" },
  { name: "project", label: "(03) Project", ph: "Role, collaboration or project", type: "text" },
]

export default function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle")
  const [err, setErr] = useState("")

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    setState("sending")
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(form))) })
      const j = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(j.error || "Something went wrong.")
      form.reset()
      setState("sent")
    } catch (x) {
      setErr(x instanceof Error ? x.message : "Something went wrong.")
      setState("error")
    }
  }

  return (
    <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 22 }}>
      {FIELDS.map((f) => (
        <label key={f.name} style={micro}>
          {f.label}
          <input className="cf" name={f.name} type={f.type} placeholder={f.ph} required={f.name !== "project"} maxLength={200} />
        </label>
      ))}
      <label style={micro}>
        (04) Message
        <textarea className="cf" name="message" placeholder="Tell me what you have in mind" required rows={5} maxLength={4000} style={{ height: 140, padding: 12, resize: "vertical" }} />
      </label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden style={{ position: "absolute", left: -9999, opacity: 0 }} />
      <button type="submit" disabled={state === "sending"} className="send">
        <span>{state === "sending" ? "Sending…" : state === "sent" ? "Message sent — thank you" : "Send message"}</span>
        <span style={{ color: "#FF2B0A" }}>↗</span>
      </button>
      {state === "error" && <p style={micro} role="alert">{err}</p>}
    </form>
  )
}
