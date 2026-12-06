// commuttr.co.za/api/manage: see your API plan and cancel it, with your live key as the login.
// The key is sent to the API only; it is never stored in the browser.
import * as React from "react"
import { SiteShell } from "./SiteChrome"
import { API_BASE } from "./billing"

type PlanView = {
  plan: string
  status: "active" | "cancelled" | "free" | "contract"
  paid_until: string | null
  renews: boolean
  message: string
}

const NAMES: Record<string, string> = {
  developer: "Developer",
  professional: "Professional",
  business: "Business",
  enterprise: "Enterprise",
  trial: "Pilot",
}

const STATUS: Record<PlanView["status"], string> = {
  active: "Active, renews monthly",
  cancelled: "Cancelled, runs to the end of the paid month",
  free: "Free",
  contract: "On an agreement with us",
}

const card: React.CSSProperties = {
  maxWidth: "640px",
  margin: "0 auto",
  padding: "32px",
  borderRadius: "28px",
  background: "#FFFFFF",
  boxShadow: "0 0 0 1px rgba(22,20,20,.06)",
  display: "grid",
  gap: "20px",
  fontFamily: "Lexend, -apple-system, system-ui, sans-serif",
  color: "#161414",
}
const muted: React.CSSProperties = { margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#665F5C" }
const button = (dark: boolean, disabled: boolean): React.CSSProperties => ({
  justifySelf: "start",
  padding: "14px 22px",
  borderRadius: "999px",
  border: dark ? "none" : "1px solid #D9CFC6",
  background: dark ? "#161414" : "#FFFFFF",
  color: dark ? "#FFFFFF" : "#161414",
  fontSize: "15px",
  fontWeight: "500",
  cursor: disabled ? "default" : "pointer",
  opacity: disabled ? 0.6 : 1,
})

export function ManagePlanPage() {
  const [key, setKey] = React.useState("")
  const [view, setView] = React.useState<PlanView | null>(null)
  const [confirming, setConfirming] = React.useState(false)
  const [busy, setBusy] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  React.useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const call = async (path: string, method: "GET" | "POST") => {
    setBusy(true)
    setError(null)
    try {
      const res = await fetch(`${API_BASE}${path}`, {
        method,
        headers: { Authorization: `Bearer ${key.trim()}` },
      })
      const data = (await res.json().catch(() => ({}))) as PlanView & { detail?: string }
      if (!res.ok) {
        setError(data.detail || "Something went wrong. Try again, or email hello@commuttr.co.za.")
        return
      }
      setView(data)
      setConfirming(false)
    } catch {
      setError("We couldn't reach Commuttr. Check your connection and try again.")
    } finally {
      setBusy(false)
    }
  }

  const show = (e: React.FormEvent) => {
    e.preventDefault()
    if (!key.trim().startsWith("ck_live_")) {
      setError("Use your live key: it starts with ck_live_.")
      return
    }
    void call("/api/billing/subscription", "GET")
  }

  return (
    <SiteShell>
      <div style={{ padding: "48px 16px 96px" }}>
        <div style={card}>
          <p style={{ margin: "0", fontSize: "13px", fontWeight: "500", letterSpacing: "0.08em", color: "#B83300" }}>
            COMMUTTR API
          </p>
          <h1 style={{ margin: "0", fontSize: "32px", letterSpacing: "-0.035em" }}>Your plan</h1>

          {!view ? (
            <form onSubmit={show} style={{ display: "grid", gap: "14px" }}>
              <p style={muted}>
                Enter your live API key to see your plan and cancel it. The key is only sent to Commuttr to find
                your account; it isn't saved.
              </p>
              <label style={{ display: "grid", gap: "8px", fontSize: "14px", fontWeight: "500" }}>
                Live key
                <input
                  type="password"
                  autoComplete="off"
                  spellCheck={false}
                  value={key}
                  onChange={(e) => setKey(e.target.value)}
                  placeholder="ck_live_..."
                  style={{
                    padding: "14px 16px",
                    borderRadius: "14px",
                    border: "1px solid #D9CFC6",
                    fontSize: "15px",
                    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                  }}
                />
              </label>
              <button type="submit" disabled={busy || !key.trim()} style={button(true, busy || !key.trim())}>
                {busy ? "Checking…" : "Show my plan"}
              </button>
            </form>
          ) : (
            <div style={{ display: "grid", gap: "16px" }}>
              <div style={{ display: "grid", gap: "4px" }}>
                <p style={{ margin: "0", fontSize: "22px", fontWeight: "500", letterSpacing: "-0.02em" }}>
                  {NAMES[view.plan] ?? view.plan}
                </p>
                <p style={{ margin: "0", fontSize: "14px", color: "#665F5C" }}>{STATUS[view.status]}</p>
              </div>
              <p style={muted}>{view.message}</p>

              {view.status === "active" && !confirming && (
                <button type="button" onClick={() => setConfirming(true)} style={button(false, false)}>
                  Cancel my plan
                </button>
              )}
              {view.status === "active" && confirming && (
                <div style={{ display: "grid", gap: "12px", padding: "20px", borderRadius: "20px", background: "#FAF4EE" }}>
                  <p style={{ ...muted, color: "#161414" }}>
                    Cancel {NAMES[view.plan] ?? view.plan}? It keeps working until the end of the month you've paid
                    for, then becomes the free Developer plan. Nothing more will be charged.
                  </p>
                  <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => void call("/api/billing/subscription/cancel", "POST")}
                      style={button(true, busy)}
                    >
                      {busy ? "Cancelling…" : "Yes, cancel"}
                    </button>
                    <button type="button" disabled={busy} onClick={() => setConfirming(false)} style={button(false, busy)}>
                      Keep my plan
                    </button>
                  </div>
                </div>
              )}
              {view.status === "free" && (
                <a href="/api#pricing" style={{ ...button(true, false), textDecoration: "none" }}>
                  See packages
                </a>
              )}
            </div>
          )}

          {error && (
            <p role="alert" style={{ margin: "0", fontSize: "15px", lineHeight: "1.5", color: "#B3261E" }}>
              {error}
            </p>
          )}

          <p style={{ margin: "0", fontSize: "13px", lineHeight: "1.55", color: "#665F5C" }}>
            Lost your key, or want to close your account completely? Email{" "}
            <a href="mailto:hello@commuttr.co.za?subject=Commuttr%20API%20account" style={{ color: "#B83300" }}>
              hello@commuttr.co.za
            </a>
            . See the{" "}
            <a href="/api/terms#t10" style={{ color: "#B83300" }}>
              API terms
            </a>{" "}
            on cancelling.
          </p>
        </div>
      </div>
    </SiteShell>
  )
}
