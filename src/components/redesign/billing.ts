// Shared by the pricing cards and the page Paystack returns to.

/** The Commuttr API. VITE_API_BASE points a local build at a local server. */
export const API_BASE = ((import.meta.env.VITE_API_BASE as string) || "https://api.commuttr.co.za").replace(/\/$/, "")

export type PaidPlan = "professional" | "business"
export type BuyPlan = "developer" | PaidPlan

/** Shown once, never stored by this site. */
export type Keys = { plan: string; daily_credits: number; live_key: string; test_key: string; docs: string }

/** A free sign-up waiting for the code emailed to prove the inbox. */
export type Pending = { signup: string; email: string; expires_in_minutes: number }
