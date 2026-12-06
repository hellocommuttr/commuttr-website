// Buying an API key from the pricing cards: a free Developer key once a code emailed to the
// buyer comes back, or a Paystack checkout for Professional and Business. The keys themselves are shown once,
// by KeysPanel, and never stored by this site.
import * as React from "react"
import "./BuyKey.css"

import { API_BASE, type BuyPlan, type Keys, type Pending } from "./billing"

type Offers = { payments_enabled: boolean; test_payments: boolean; plans: { plan: string; available: boolean }[] }

const PLAN_NAMES: Record<BuyPlan, string> = { developer: "Developer", professional: "Professional", business: "Business" }

let offers: Promise<Offers | null> | null = null

/**
 * A free sign-up waiting for its code, kept for this tab only, so closing the dialog and
 * opening it again goes back to the code box rather than sending a second code. Only the
 * sign-up id and email are kept, never the code or a key.
 */
const PENDING_KEY = "commuttr.pending-signup"

function savePending(p: Pending) {
  try {
    const until = Date.now() + p.expires_in_minutes * 60_000
    window.sessionStorage.setItem(PENDING_KEY, JSON.stringify({ ...p, until }))
  } catch {
    // Private mode without storage: the email link still works.
  }
}

function loadPending(): Pending | null {
  try {
    const saved = JSON.parse(window.sessionStorage.getItem(PENDING_KEY) ?? "null") as (Pending & { until: number }) | null
    if (!saved || saved.until <= Date.now()) return null
    return { ...saved, expires_in_minutes: Math.max(1, Math.ceil((saved.until - Date.now()) / 60_000)) }
  } catch {
    return null
  }
}

export function clearPendingSignup() {
  try {
    window.sessionStorage.removeItem(PENDING_KEY)
  } catch {
    // nothing kept
  }
}

/** Which plans can be bought by card right now; asked once per page load. */
function loadOffers(): Promise<Offers | null> {
  offers ??= fetch(`${API_BASE}/api/billing/plans`)
    .then((r) => (r.ok ? (r.json() as Promise<Offers>) : null))
    .catch(() => null)
  return offers
}

async function post<T>(path: string, body: unknown): Promise<T> {
  let res: Response
  try {
    res = await fetch(`${API_BASE}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
  } catch {
    throw new Error("We could not reach Commuttr. Check your connection and try again.")
  }
  const data = (await res.json().catch(() => ({}))) as { detail?: string } & T
  if (!res.ok) throw new Error(data.detail || "Something went wrong. Please try again.")
  return data
}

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

function CopyRow({ label, value, hint }: { label: string; value: string; hint: string }) {
  const [copied, setCopied] = React.useState(false)
  const copy = () => {
    void navigator.clipboard?.writeText(value).then(() => {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    })
  }
  return (
    <div style={{ display: "grid", gap: "6px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: muted }}>
        <span style={{ fontWeight: "500", color: ink }}>{label}</span>
        <span>{hint}</span>
      </div>
      <div style={{ display: "flex", gap: "8px", alignItems: "stretch" }}>
        <code
          style={{
            flex: "1 1 auto",
            minWidth: "0",
            padding: "12px 14px",
            borderRadius: "12px",
            background: "#FAF4EE",
            border: `1px solid ${line}`,
            fontSize: "13px",
            overflowWrap: "anywhere",
            userSelect: "all",
          }}
        >
          {value}
        </code>
        <button
          type="button"
          onClick={copy}
          style={{ flex: "0 0 auto", padding: "0 16px", borderRadius: "12px", border: "0", background: ink, color: "#FFFFFF", font: "inherit", fontSize: "14px", cursor: "pointer" }}
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
    </div>
  )
}

/** The keys, once. Nothing here keeps them. */
export function KeysPanel({ keys }: { keys: Keys }) {
  return (
    <div style={{ display: "grid", gap: "16px" }}>
      <p style={{ margin: "0", padding: "12px 14px", borderRadius: "12px", background: "#FFF1EA", color: "#8A2A00", fontSize: "14px", lineHeight: "1.5" }}>
        Copy both keys now and keep them on your server. This is the only time they are shown.
      </p>
      <CopyRow label="Live key" value={keys.live_key} hint={`${keys.daily_credits.toLocaleString("en-ZA")} credits a day`} />
      <CopyRow label="Test key" value={keys.test_key} hint="Sample data, 0 credits" />
      <p style={{ margin: "0", fontSize: "14px", lineHeight: "1.55", color: muted }}>
        Try it now:{" "}
        <code style={{ fontSize: "13px" }}>curl https://api.commuttr.co.za/v1/status -H "Authorization: Bearer YOUR_TEST_KEY"</code>
        . Then read the{" "}
        <a href="/docs" style={{ color: "#B83300", fontWeight: "500" }}>
          API docs
        </a>
        .
      </p>
    </div>
  )
}

function BuyDialog({ plan, fallbackHref, onClose }: { plan: BuyPlan; fallbackHref: string; onClose: () => void }) {
  const [name, setName] = React.useState("")
  const [email, setEmail] = React.useState("")
  const [company, setCompany] = React.useState("")
  const [agreed, setAgreed] = React.useState(false)
  const [busy, setBusy] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const [keys, setKeys] = React.useState<Keys | null>(null)
  const [pending, setPending] = React.useState<Pending | null>(() => (plan === "developer" ? loadPending() : null))
  const [code, setCode] = React.useState("")
  const [cardsOff, setCardsOff] = React.useState(false)
  const [testPayments, setTestPayments] = React.useState(false)
  const dialog = React.useRef<HTMLDialogElement>(null)

  React.useEffect(() => {
    dialog.current?.showModal()
    if (plan !== "developer") {
      void loadOffers().then((o) => {
        setCardsOff(!o?.plans.find((p) => p.plan === plan)?.available)
        setTestPayments(!!o?.test_payments)
      })
    }
  }, [plan])

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setError(null)
    try {
      if (plan === "developer") {
        const res = await post<Keys | Pending>("/api/billing/developer", { name, email, company, accept_terms: agreed })
        if ("live_key" in res) {
          setKeys(res)
          clearPendingSignup()
        }
        else {
          setPending(res)
          savePending(res)
          setCode("")
        }
      } else {
        const started = await post<{ authorization_url: string }>("/api/billing/checkout", { plan, name, email, company, accept_terms: agreed })
        window.location.assign(started.authorization_url)
        return
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.")
    }
    setBusy(false)
  }

  const confirm = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!pending) return
    setBusy(true)
    setError(null)
    try {
      setKeys(await post<Keys>("/api/billing/developer/verify", { signup: pending.signup, code }))
      setPending(null)
      clearPendingSignup()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.")
    }
    setBusy(false)
  }

  const startAgain = () => {
    setPending(null)
    clearPendingSignup()
    setCode("")
    setError(null)
  }

  const paid = plan !== "developer"
  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialog.current && !keys) dialog.current?.close()
      }}
      aria-labelledby="buy-title"
      className="cm-buy"
      style={{ width: "min(520px, calc(100vw - 32px))", maxHeight: "calc(100dvh - 32px)", overflowY: "auto", margin: "auto", padding: "0", border: "0", borderRadius: "24px", background: "#FFFFFF", color: ink, fontFamily: "Lexend, -apple-system, system-ui, sans-serif", boxShadow: "0 24px 80px rgba(22,20,20,.25)" }}
    >
      <div style={{ padding: "28px", display: "grid", gap: "18px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", gap: "12px" }}>
          <div>
            <h2 id="buy-title" style={{ margin: "0", fontSize: "24px", letterSpacing: "-0.03em" }}>
              {keys ? "Your keys" : pending ? "Check your email" : paid ? `Get ${PLAN_NAMES[plan]}` : "Get a free Developer key"}
            </h2>
            {!keys && (
              <p style={{ margin: "6px 0 0", fontSize: "15px", lineHeight: "1.5", color: muted }}>
                {pending ? (
                  <>
                    We sent a 6-digit code to <strong style={{ color: ink, fontWeight: "500" }}>{pending.email}</strong>. It expires in {pending.expires_in_minutes} minutes. If you close this, the link in the email brings you back.
                  </>
                ) : paid ? (
                  <>
                    You'll pay securely on Paystack, then come straight back to your keys. Cancel any time at{" "}
                    <a href="/api/manage" style={{ color: "#B83300" }}>
                      commuttr.co.za/api/manage
                    </a>
                    .
                  </>
                ) : (
                  "50 credits a day and a test key for sample data. No card needed. We'll email you a code to confirm your address."
                )}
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

        {keys ? (
          <KeysPanel keys={keys} />
        ) : pending ? (
          <form onSubmit={confirm} style={{ display: "grid", gap: "12px" }}>
            <label style={{ display: "grid", gap: "6px", fontSize: "14px", fontWeight: "500" }}>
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
                style={{ ...field, fontSize: "22px", letterSpacing: "0.3em", textAlign: "center" }}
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
              style={{ marginTop: "4px", padding: "15px", borderRadius: "999px", border: "0", background: orange, color: "#FFFFFF", font: "inherit", fontSize: "15px", fontWeight: "500", cursor: busy ? "wait" : "pointer", opacity: busy ? 0.7 : 1 }}
            >
              {busy ? "One moment…" : "Show my keys"}
            </button>
            <p style={{ margin: "0", fontSize: "13px", lineHeight: "1.5", color: muted, textAlign: "center" }}>
              No email? Check your spam folder, or{" "}
              <button type="button" onClick={startAgain} style={{ padding: "0", border: "0", background: "none", color: "#B83300", font: "inherit", cursor: "pointer", textDecoration: "underline" }}>
                start again
              </button>
              .
            </p>
          </form>
        ) : paid && cardsOff ? (
          <div style={{ display: "grid", gap: "14px" }}>
            <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.55", color: muted }}>
              Card payments open soon. Email us and we'll set up {PLAN_NAMES[plan]} for you today.
            </p>
            <a href={fallbackHref} style={{ padding: "14px", borderRadius: "999px", background: orange, color: "#FFFFFF", textAlign: "center", fontSize: "15px", fontWeight: "500" }}>
              Email hello@commuttr.co.za
            </a>
          </div>
        ) : (
          <form onSubmit={submit} style={{ display: "grid", gap: "12px" }}>
            <label style={{ display: "grid", gap: "6px", fontSize: "14px", fontWeight: "500" }}>
              Your name
              <input required maxLength={100} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} style={field} />
            </label>
            <label style={{ display: "grid", gap: "6px", fontSize: "14px", fontWeight: "500" }}>
              Work email
              <input required type="email" maxLength={254} autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} style={field} />
            </label>
            <label style={{ display: "grid", gap: "6px", fontSize: "14px", fontWeight: "500" }}>
              <span>
                Company <span style={{ fontWeight: "400", color: muted }}>{paid ? "(on your invoice)" : "(optional)"}</span>
              </span>
              <input required={paid} maxLength={120} autoComplete="organization" value={company} onChange={(e) => setCompany(e.target.value)} style={field} />
            </label>
            <label style={{ display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "14px", lineHeight: "1.5", color: muted }}>
              <input
                required
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                style={{ width: "18px", height: "18px", margin: "2px 0 0", flex: "0 0 auto", accentColor: orange }}
              />
              <span>
                I agree to the{" "}
                <a href="/api/terms" target="_blank" rel="noopener" style={{ color: "#B83300" }}>
                  API terms
                </a>
                {paid ? ", including how my plan renews and how to cancel it" : ", including one free account per person"}.
              </span>
            </label>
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
              {busy ? "One moment…" : paid ? "Continue to payment" : "Get my key"}
            </button>
            <p style={{ margin: "0", fontSize: "13px", lineHeight: "1.5", color: muted, textAlign: "center" }}>
              {paid ? `Billed monthly in rand by Payb4 (Pty) Ltd, trading as Commuttr. No VAT is added. Paid securely through Paystack${testPayments ? " (test mode: use a Paystack test card)" : ""}. ` : ""}
              See our{" "}
              <a href="/privacy" style={{ color: "#B83300" }}>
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

/** A pricing card's button. Without JavaScript it is still the old email link. */
export function BuyButton({ plan, fallbackHref, style, children }: { plan: BuyPlan; fallbackHref: string; style: React.CSSProperties; children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false)
  React.useEffect(() => {
    if (plan !== "developer") void loadOffers()
  }, [plan])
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
      {open && <BuyDialog plan={plan} fallbackHref={fallbackHref} onClose={() => setOpen(false)} />}
    </>
  )
}
