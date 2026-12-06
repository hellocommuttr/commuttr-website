// The Enterprise "Talk to sales" form. It used to be a mailto link, which does nothing on a
// computer with no mail app set up and left us no record. Now the enquiry is kept, emailed to
// hello@commuttr.co.za at once, and the sender gets an acknowledgement.
import * as React from "react"
import "./BuyKey.css"

import { API_BASE } from "./billing"

const ink = "#161414"
const muted = "#665F5C"
const line = "#E8DFD6"
const orange = "#FF4A0A"

const field: React.CSSProperties = {
  width: "100%",
  padding: "13px 16px",
  borderRadius: "14px",
  border: `1px solid ${line}`,
  background: "#FFFFFF",
  font: "inherit",
  fontSize: "15px",
  color: ink,
}
const label: React.CSSProperties = { display: "grid", gap: "6px", fontSize: "14px", fontWeight: "500" }
const optional = <span style={{ fontWeight: "400", color: muted }}>(optional)</span>

/** A whole number, or null when left empty. */
function count(v: string): number | null {
  const n = Number(v.replace(/[\s,]/g, ""))
  return v.trim() === "" || !Number.isFinite(n) ? null : Math.round(n)
}

function EnquiryDialog({ topic, onClose }: { topic: "enterprise" | "approval"; onClose: () => void }) {
  const [form, setForm] = React.useState({ name: "", company: "", email: "", phone: "", sites: "", workers: "", message: "", website: "" })
  const [busy, setBusy] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const [done, setDone] = React.useState<string | null>(null)
  const dialog = React.useRef<HTMLDialogElement>(null)
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  React.useEffect(() => {
    dialog.current?.showModal()
  }, [])

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setError(null)
    try {
      const res = await fetch(`${API_BASE}/api/billing/enterprise-enquiry`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          sites: count(form.sites),
          workers: count(form.workers),
          message: topic === "approval" && form.message.trim() ? `[Customer-facing use] ${form.message}` : form.message,
        }),
      })
      const data = (await res.json().catch(() => ({}))) as { message?: string; detail?: string }
      if (!res.ok) setError(data.detail || "Something went wrong. Please try again, or email hello@commuttr.co.za.")
      else setDone(data.message || "Thanks. We'll be in touch within one working day.")
    } catch {
      setError("We couldn't reach Commuttr. Check your connection, or email hello@commuttr.co.za.")
    }
    setBusy(false)
  }

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current?.close()
      }}
      aria-labelledby="enquiry-title"
      className="cm-buy"
      style={{ width: "min(560px, calc(100vw - 32px))", maxHeight: "calc(100dvh - 32px)", overflowY: "auto", margin: "auto", padding: "0", border: "0", borderRadius: "24px", background: "#FFFFFF", color: ink, fontFamily: "Lexend, -apple-system, system-ui, sans-serif", boxShadow: "0 24px 80px rgba(22,20,20,.25)" }}
    >
      <div style={{ padding: "28px", display: "grid", gap: "18px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", gap: "12px" }}>
          <div>
            <h2 id="enquiry-title" style={{ margin: "0", fontSize: "24px", letterSpacing: "-0.03em" }}>
              {done ? "Thanks, we've got it" : topic === "approval" ? "Customer-facing use" : "Talk to us about Enterprise"}
            </h2>
            {!done && (
              <p style={{ margin: "6px 0 0", fontSize: "15px", lineHeight: "1.5", color: muted }}>
                {topic === "approval"
                  ? "Tell us how you'd show Commuttr data outside your organisation. We reply within one working day."
                  : "Tell us roughly how many sites and staff you have. We reply within one working day to plan a pilot."}
              </p>
            )}
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={() => dialog.current?.close()}
            style={{ width: "40px", height: "40px", flex: "0 0 auto", borderRadius: "50%", border: "0", background: "#FAF4EE", color: ink, cursor: "pointer", fontSize: "20px", lineHeight: "1" }}
          >
            ×
          </button>
        </div>

        {done ? (
          <>
            <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: muted }}>{done}</p>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              style={{ padding: "15px", borderRadius: "999px", border: "0", background: ink, color: "#FFFFFF", font: "inherit", fontSize: "15px", fontWeight: "500", cursor: "pointer" }}
            >
              Close
            </button>
          </>
        ) : (
          <form onSubmit={submit} style={{ display: "grid", gap: "12px" }}>
            <label style={label}>
              Your name
              <input required maxLength={100} autoComplete="name" value={form.name} onChange={set("name")} style={field} />
            </label>
            <label style={label}>
              Company
              <input required maxLength={120} autoComplete="organization" value={form.company} onChange={set("company")} style={field} />
            </label>
            <label style={label}>
              Work email
              <input required type="email" maxLength={254} autoComplete="email" value={form.email} onChange={set("email")} style={field} />
            </label>
            <label style={label}>
              <span>Phone {optional}</span>
              <input type="tel" maxLength={40} autoComplete="tel" value={form.phone} onChange={set("phone")} style={field} />
            </label>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              <label style={label}>
                <span>Sites {optional}</span>
                <input inputMode="numeric" maxLength={9} placeholder="e.g. 40" value={form.sites} onChange={set("sites")} style={field} />
              </label>
              <label style={label}>
                <span>Staff {optional}</span>
                <input inputMode="numeric" maxLength={9} placeholder="e.g. 3,000" value={form.workers} onChange={set("workers")} style={field} />
              </label>
            </div>
            <label style={label}>
              <span>
                {topic === "approval" ? "How you'd use it" : "Anything else"} {topic === "approval" ? null : optional}
              </span>
              <textarea
                required={topic === "approval"}
                maxLength={2000}
                rows={4}
                value={form.message}
                onChange={set("message")}
                style={{ ...field, resize: "vertical" }}
              />
            </label>
            {/* Hidden from people; a bot that fills it in is ignored. */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={form.website}
              onChange={set("website")}
              style={{ position: "absolute", left: "-10000px", width: "1px", height: "1px", opacity: 0 }}
            />
            {error && (
              <p role="alert" style={{ margin: "0", padding: "12px 14px", borderRadius: "12px", background: "#FFF1EA", color: "#8A2A00", fontSize: "14px", lineHeight: "1.5" }}>
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={busy}
              style={{ marginTop: "4px", padding: "15px", borderRadius: "999px", border: "0", background: orange, color: "#FFFFFF", font: "inherit", fontSize: "15px", fontWeight: "500", cursor: busy ? "wait" : "pointer", opacity: busy ? 0.7 : 1 }}
            >
              {busy ? "Sending…" : "Send"}
            </button>
            <p style={{ margin: "0", fontSize: "12.5px", lineHeight: "1.5", color: muted, textAlign: "center" }}>
              We use these details only to reply to you. See our{" "}
              <a href="/privacy#api" style={{ color: "#B83300" }}>
                privacy policy
              </a>
              .
            </p>
          </form>
        )}
      </div>
    </dialog>
  )
}

/** A link that opens the enquiry form; without JavaScript it is still the old email link. */
export function EnquiryButton({ topic = "enterprise", fallbackHref, style, children }: { topic?: "enterprise" | "approval"; fallbackHref: string; style: React.CSSProperties; children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false)
  return (
    <>
      <a
        href={fallbackHref}
        onClick={(e) => {
          e.preventDefault()
          setOpen(true)
        }}
        style={style}
      >
        {children}
      </a>
      {open && <EnquiryDialog topic={topic} onClose={() => setOpen(false)} />}
    </>
  )
}
