// commuttr.co.za/api/confirm?signup=sgn_...: the link in the code email, for a customer who
// closed the page that asked for the code. The link carries the sign-up, never the code, and
// nothing happens until the code is typed: a mail scanner opening the link sees an empty form.
import * as React from "react"
import { SiteShell } from "./SiteChrome"
import { KeysPanel, clearPendingSignup } from "./BuyKey"
import { API_BASE, type Keys } from "./billing"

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

export function ConfirmPage() {
  const signup = React.useMemo(() => new URLSearchParams(window.location.search).get("signup") ?? "", [])
  const [code, setCode] = React.useState("")
  const [keys, setKeys] = React.useState<Keys | null>(null)
  const [busy, setBusy] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  const confirm = async (e: React.FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setError(null)
    try {
      const res = await fetch(`${API_BASE}/api/billing/developer/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ signup, code }),
      })
      const data = (await res.json().catch(() => ({}))) as Keys & { detail?: string }
      if (!res.ok) {
        setError(data.detail || "Something went wrong. Please try again.")
      } else {
        setKeys(data)
        clearPendingSignup()
        // The sign-up is used up; keep it out of the address bar and history.
        window.history.replaceState(null, "", "/api/confirm")
      }
    } catch {
      setError("We couldn't reach Commuttr. Check your connection and try again.")
    }
    setBusy(false)
  }

  return (
    <SiteShell>
      <div style={{ padding: "48px 16px 96px" }}>
        <div style={card}>
          <p style={{ margin: "0", fontSize: "13px", fontWeight: "500", letterSpacing: "0.08em", color: "#B83300" }}>
            COMMUTTR API
          </p>
          {keys ? (
            <>
              <h1 style={{ margin: "0", fontSize: "32px", letterSpacing: "-0.035em" }}>Your keys</h1>
              <KeysPanel keys={keys} />
            </>
          ) : !signup ? (
            <>
              <h1 style={{ margin: "0", fontSize: "32px", letterSpacing: "-0.035em" }}>Open the link in your email</h1>
              <p style={muted}>
                This page needs the link from your Commuttr code email. No email, or it expired?{" "}
                <a href="/api#pricing" style={{ color: "#B83300" }}>
                  Ask for a new code
                </a>
                .
              </p>
            </>
          ) : (
            <>
              <h1 style={{ margin: "0", fontSize: "32px", letterSpacing: "-0.035em" }}>Enter your code</h1>
              <p style={muted}>Type the 6-digit code from the email to see your free Developer keys.</p>
              <form onSubmit={confirm} style={{ display: "grid", gap: "14px" }}>
                <label style={{ display: "grid", gap: "8px", fontSize: "14px", fontWeight: "500" }}>
                  Code from the email
                  <input
                    required
                    autoFocus
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    pattern="[0-9 ]{6,7}"
                    maxLength={7}
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    style={{ padding: "14px 16px", borderRadius: "14px", border: "1px solid #D9CFC6", fontSize: "22px", letterSpacing: "0.3em", textAlign: "center" }}
                  />
                </label>
                {error && (
                  <p role="alert" style={{ margin: "0", padding: "12px 14px", borderRadius: "12px", background: "#FFF1EA", color: "#8A2A00", fontSize: "14px", lineHeight: "1.5" }}>
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={busy}
                  style={{ padding: "15px", borderRadius: "999px", border: "0", background: "#FF4A0A", color: "#FFFFFF", font: "inherit", fontSize: "15px", fontWeight: "500", cursor: busy ? "wait" : "pointer", opacity: busy ? 0.7 : 1 }}
                >
                  {busy ? "One moment…" : "Show my keys"}
                </button>
              </form>
              <p style={{ margin: "0", fontSize: "13px", lineHeight: "1.55", color: "#665F5C" }}>
                Code expired or used up?{" "}
                <a href="/api#pricing" style={{ color: "#B83300" }}>
                  Ask for a new one
                </a>
                .
              </p>
            </>
          )}
        </div>
      </div>
    </SiteShell>
  )
}
