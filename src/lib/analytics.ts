type Gtag = (...args: unknown[]) => void

/** Sends a custom event to Google Analytics (gtag.js is loaded in index.html). No-ops if gtag is unavailable. */
export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return
  const gtag = (window as unknown as { gtag?: Gtag }).gtag
  if (typeof gtag !== "function") return
  gtag("event", name, params)
}

/** Where on the page a link sits: "nav", "footer", "menu" or the id of its section. */
function placement(el: Element): string {
  if (el.closest('[role="dialog"]')) return "menu"
  if (el.closest("header")) return "nav"
  if (el.closest("footer")) return "footer"
  return el.closest("section[id], article[id]")?.id || "page"
}

const SOCIAL: Record<string, string> = {
  "linkedin.com": "linkedin",
  "instagram.com": "instagram",
  "facebook.com": "facebook",
}

/** Names the click for analytics, or returns null for links not worth tracking. */
function classify(url: URL): { event: string; params?: Record<string, unknown> } | null {
  if (url.protocol === "mailto:") {
    const subject = url.searchParams.get("subject") ?? ""
    const pkg = subject.match(/^Commuttr API: (.+)$/)?.[1]
    if (pkg) return { event: "api_package_click", params: { package: pkg } }
    if (subject.startsWith("Commuttr API")) return { event: "api_access_click", params: { subject } }
    return { event: "contact_email_click" }
  }
  if (url.hostname === "app.commuttr.co.za") return { event: "try_commuttr_click" }
  const network = Object.entries(SOCIAL).find(([host]) => url.hostname.endsWith(host))?.[1]
  if (network) return { event: "social_click", params: { network } }
  if (url.origin === window.location.origin) {
    const path = url.pathname.replace(/\/$/, "") || "/"
    if (path === "/api") return { event: "api_pricing_click" }
    if (path === "/docs") return { event: "api_docs_click" }
    if (path === "/partner") return { event: "partner_click" }
  }
  return null
}

/**
 * Tracks clicks on the site's key links (Try Commuttr, API packages, docs,
 * partner, email and social) with one listener, so new buttons are covered
 * without wiring each one. Returns a function that removes the listener.
 */
export function installClickTracking(): () => void {
  const onClick = (e: MouseEvent) => {
    const link = (e.target as Element | null)?.closest?.("a[href]")
    if (!(link instanceof HTMLAnchorElement)) return
    let url: URL
    try {
      url = new URL(link.href, window.location.href)
    } catch {
      return
    }
    const hit = classify(url)
    if (!hit) return
    trackEvent(hit.event, {
      ...hit.params,
      link_text: ((link.textContent ?? "").replace(/\s+/g, " ").trim() || link.getAttribute("aria-label") || "").slice(0, 80),
      link_location: placement(link),
      page_path: window.location.pathname,
      // Let GA send the hit even though the page may be navigating away.
      transport_type: "beacon",
    })
  }
  document.addEventListener("click", onClick, { capture: true })
  return () => document.removeEventListener("click", onClick, { capture: true })
}
