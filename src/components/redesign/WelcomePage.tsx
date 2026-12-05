// Where Paystack sends a customer after paying: /api/welcome?reference=cmt_...
// Asks Commuttr whether the payment went through and shows the keys, once.
import * as React from "react"
import { SiteShell } from "./SiteChrome"
import { KeysPanel } from "./BuyKey"
import { API_BASE, type Keys } from "./billing"

type Status = { reference: string; status: "pending" | "paid" | "failed"; plan: string; keys: Keys | null; message: string }

const PLAN_NAMES: Record<string, string> = { professional: "Professional", business: "Business" }

export function WelcomePage() {
  const reference = React.useMemo(() => new URLSearchParams(window.location.search).get("reference") ?? "", [])
  const [status, setStatus] = React.useState<Status | null>(null)
  const [error, setError] = React.useState<string | null>(reference ? null : "This page needs the reference Paystack sends you back with.")

  React.useEffect(() => {
    if (!reference) return
    let stopped = false
    let tries = 0
    const check = async () => {
      tries++
      try {
        const res = await fetch(`${API_BASE}/api/billing/checkout/${encodeURIComponent(reference)}`)
        const data = (await res.json().catch(() => ({}))) as Status & { detail?: string }
        // Keys come back once only. Keep them even if this effect has been torn down
        // (React re-runs effects in development), and never let a later answer without
        // them replace an answer with them.
        if (res.ok) setStatus((prev) => (prev?.keys ? prev : data))
        if (stopped) return
        if (!res.ok) {
          setError(data.detail || "We could not find that payment.")
          return
        }
        // Paystack can take a few seconds to confirm; ask again for up to two minutes.
        if (data.status === "pending" && tries < 40) window.setTimeout(check, 3000)
      } catch {
        if (!stopped && tries < 40) window.setTimeout(check, 3000)
      }
    }
    void check()
    return () => {
      stopped = true
    }
  }, [reference])

  const plan = status ? PLAN_NAMES[status.plan] ?? status.plan : ""
  return (
    <SiteShell>
      <main style={{ padding: "48px 16px 96px" }}>
        <div style={{ maxWidth: "640px", margin: "0 auto", padding: "32px", borderRadius: "28px", background: "#FFFFFF", boxShadow: "0 0 0 1px rgba(22,20,20,.06)", display: "grid", gap: "20px", fontFamily: "Lexend, -apple-system, system-ui, sans-serif", color: "#161414" }}>
          <p style={{ margin: "0", fontSize: "13px", fontWeight: "500", letterSpacing: "0.08em", color: "#B83300" }}>COMMUTTR API</p>
          {error ? (
            <>
              <h1 style={{ margin: "0", fontSize: "32px", letterSpacing: "-0.035em" }}>Something's not right</h1>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#665F5C" }}>
                {error} If you paid, email{" "}
                <a href="mailto:hello@commuttr.co.za?subject=Commuttr%20API%20payment" style={{ color: "#B83300" }}>
                  hello@commuttr.co.za
                </a>{" "}
                and we'll sort it out.
              </p>
            </>
          ) : !status || status.status === "pending" ? (
            <>
              <h1 style={{ margin: "0", fontSize: "32px", letterSpacing: "-0.035em" }}>Confirming your payment…</h1>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#665F5C" }}>
                This usually takes a few seconds. Keep this page open: your keys appear here.
              </p>
            </>
          ) : status.status === "failed" ? (
            <>
              <h1 style={{ margin: "0", fontSize: "32px", letterSpacing: "-0.035em" }}>The payment didn't go through</h1>
              <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#665F5C" }}>{status.message}</p>
              <a href="/api#pricing" style={{ justifySelf: "start", padding: "14px 22px", borderRadius: "999px", background: "#FF4A0A", color: "#FFFFFF", fontSize: "15px", fontWeight: "500" }}>
                Try again
              </a>
            </>
          ) : (
            <>
              <h1 style={{ margin: "0", fontSize: "32px", letterSpacing: "-0.035em" }}>Welcome to {plan}</h1>
              {status.keys ? (
                <KeysPanel keys={status.keys} />
              ) : (
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "#665F5C" }}>{status.message}</p>
              )}
              <p style={{ margin: "0", fontSize: "13px", color: "#665F5C" }}>Reference {status.reference}</p>
            </>
          )}
        </div>
      </main>
    </SiteShell>
  )
}
