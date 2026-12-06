// Shared navigation and footer for the redesigned marketing pages.
import * as React from "react"
import wordmarkDark from "@/assets/redesign/wordmark-dark.png"
import { APP_LINKS } from "@/data/content"
import "./HomePage.css"

// Evaluated when the page loads, so the footer always shows the current year.
const YEAR = new Date().getFullYear()

export function SiteNav() {
  const [menuOpen, setMenuOpen] = React.useState(false)
  const menuExpanded = menuOpen ? "true" : "false"
  const openMenu = () => setMenuOpen(true)
  const closeMenu = () => setMenuOpen(false)

  return (
<>
{/* FLOATING NAV */}
<header style={{ position: "sticky", top: "0", zIndex: "10", padding: "16px" }}>
<nav aria-label="Main" style={{ maxWidth: "1408px", margin: "0 auto", minHeight: "72px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px", padding: "0 12px 0 24px", borderRadius: "36px", background: "rgba(250,244,238,.82)", backdropFilter: "saturate(180%) blur(20px)", WebkitBackdropFilter: "saturate(180%) blur(20px)", boxShadow: "0 0 0 1px rgba(22,20,20,.06)" }}>
<a href="/" style={{ display: "flex", alignItems: "center" }}>
<img src={wordmarkDark} alt="Commuttr home" style={{ height: "26px", width: "auto", display: "block" }} />
</a>
<div className="nav-links" style={{ display: "flex", flexWrap: "wrap", gap: "4px 28px", fontSize: "14px", fontWeight: "500", color: "#665F5C" }}>
<a href="/#product" style={{ display: "flex", alignItems: "center", gap: "4px" }}>
Product
<svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
<path d="M6 9l6 6 6-6">

</path>
</svg>
</a>
{" "}
<a href="/#how">
How it works
</a>
{" "}
<a href="/#disruptions">
Disruptions
</a>
{" "}
<a href="/#who" style={{ display: "flex", alignItems: "center", gap: "4px" }}>
Who it's for
<svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
<path d="M6 9l6 6 6-6">

</path>
</svg>
</a>
{" "}
<a href="/api">
API
</a>
{" "}
<a href="/#faq">
FAQ
</a>
{" "}
<a href="/blog">
Blog
</a>
</div>
<div className="nav-cta" style={{ display: "flex", alignItems: "center", gap: "4px" }}>
<a href="/partner" style={{ padding: "12px 16px", fontSize: "14px", fontWeight: "500", color: "#665F5C" }}>
Partner with us
</a>
{" "}
<a href={APP_LINKS.web} style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "13px 18px", borderRadius: "999px", background: "#FF4A0A", color: "#FFFFFF", fontSize: "14px", fontWeight: "500" }}>
Try Commuttr{" "}
<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
<path d="M5 12h14M13 6l6 6-6 6">

</path>
</svg>
</a>
</div>
<button type="button" className="nav-burger" aria-label="Open menu" aria-expanded={menuExpanded} onClick={openMenu} style={{ display: "none", width: "48px", height: "48px", border: "0", borderRadius: "50%", background: "transparent", color: "#161414", cursor: "pointer", placeItems: "center", boxShadow: "none" }}>
<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
<path d="M4 7h16M4 12h16M4 17h16">

</path>
</svg>
</button>
</nav>
</header>
{menuOpen && (
<>
<div role="dialog" aria-modal="true" aria-label="Menu" style={{ position: "fixed", inset: "0", zIndex: "50", background: "#FAF4EE", padding: "16px", display: "flex", flexDirection: "column", overflowY: "auto" }}>
<div style={{ minHeight: "72px", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 12px 0 24px", borderRadius: "36px", boxShadow: "0 0 0 1px rgba(22,20,20,.06)" }}>
<img src={wordmarkDark} alt="Commuttr" style={{ height: "24px", width: "auto" }} />
<button type="button" aria-label="Close menu" onClick={closeMenu} style={{ width: "48px", height: "48px", border: "0", borderRadius: "50%", background: "transparent", color: "#161414", cursor: "pointer", display: "grid", placeItems: "center", boxShadow: "none" }}>
<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
<path d="M6 6l12 12M18 6L6 18">

</path>
</svg>
</button>
</div>
<nav aria-label="Mobile" style={{ display: "flex", flexDirection: "column", padding: "24px 8px 0" }}>
<a href="/#product" onClick={closeMenu} className="j" style={{ padding: "18px 0", borderBottom: "1px solid #E8DFD6", fontSize: "26px", fontWeight: "500", letterSpacing: "-0.03em" }}>
Product
</a>
{" "}
<a href="/#how" onClick={closeMenu} className="j" style={{ padding: "18px 0", borderBottom: "1px solid #E8DFD6", fontSize: "26px", fontWeight: "500", letterSpacing: "-0.03em" }}>
How it works
</a>
{" "}
<a href="/#disruptions" onClick={closeMenu} className="j" style={{ padding: "18px 0", borderBottom: "1px solid #E8DFD6", fontSize: "26px", fontWeight: "500", letterSpacing: "-0.03em" }}>
Disruptions
</a>
{" "}
<a href="/#who" onClick={closeMenu} className="j" style={{ padding: "18px 0", borderBottom: "1px solid #E8DFD6", fontSize: "26px", fontWeight: "500", letterSpacing: "-0.03em" }}>
Who it's for
</a>
{" "}
<a href="/api" className="j" style={{ padding: "18px 0", borderBottom: "1px solid #E8DFD6", fontSize: "26px", fontWeight: "500", letterSpacing: "-0.03em" }}>
API packages
</a>
{" "}
<a href="/#faq" onClick={closeMenu} className="j" style={{ padding: "18px 0", borderBottom: "1px solid #E8DFD6", fontSize: "26px", fontWeight: "500", letterSpacing: "-0.03em" }}>
FAQ
</a>
{" "}
<a href="/blog" className="j" style={{ padding: "18px 0", borderBottom: "1px solid #E8DFD6", fontSize: "26px", fontWeight: "500", letterSpacing: "-0.03em" }}>
Blog
</a>
{" "}
<a href="/partner" onClick={closeMenu} className="j" style={{ padding: "18px 0", borderBottom: "1px solid #E8DFD6", fontSize: "26px", fontWeight: "500", letterSpacing: "-0.03em" }}>
Partner with us
</a>
</nav>
<a href={APP_LINKS.web} onClick={closeMenu} style={{ margin: "auto 8px 8px", padding: "18px", borderRadius: "999px", background: "#FF4A0A", color: "#FFFFFF", textAlign: "center", fontSize: "16px", fontWeight: "500" }}>
Try Commuttr →
</a>
</div>
</>
)}
</>
  )
}

export function SiteFooter() {
  return (
<>
{/* FOOTER */}
<footer style={{ padding: "72px 16px 24px", background: "radial-gradient(160% 100% at 50% 100%, rgba(255,74,10,.22) 0%, rgba(255,140,90,.12) 35%, rgba(250,244,238,0) 75%), #FAF4EE" }}>
<div style={{ maxWidth: "1376px", margin: "0 auto" }}>
<div style={{ display: "flex", flexWrap: "wrap", gap: "48px" }}>
<div style={{ flex: "3 1 600px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(180px, 100%), 1fr))", gap: "40px" }}>
<div style={{ display: "grid", gap: "12px", alignContent: "start", fontSize: "14px", color: "#665F5C" }}>
<p style={{ margin: "0 0 6px", paddingBottom: "12px", borderBottom: "1px solid #E8DFD6", fontSize: "15px", fontWeight: "600", color: "#161414" }}>
Product
</p>
<a href="/#product">
Journey planning
</a>
<a href="/#product">
Fare estimation
</a>
<a href="/#app">
Live tracking
</a>
<a href="/#app">
Planner
</a>
</div>
<div style={{ display: "grid", gap: "12px", alignContent: "start", fontSize: "14px", color: "#665F5C" }}>
<p style={{ margin: "0 0 6px", paddingBottom: "12px", borderBottom: "1px solid #E8DFD6", fontSize: "15px", fontWeight: "600", color: "#161414" }}>
Company
</p>
<a href="/api">
Disruptions API
</a>
<a href="/docs">
API docs
</a>
<a href="/blog">
Blog
</a>
<a href="/partner">
Partner with us
</a>
<a href="mailto:hello@commuttr.co.za">
Contact
</a>
<a href="/privacy">
Privacy policy
</a>
<a href="/api/terms">
API terms
</a>
</div>
<div style={{ display: "grid", gap: "12px", alignContent: "start", fontSize: "14px", color: "#665F5C" }}>
<p style={{ margin: "0 0 6px", paddingBottom: "12px", borderBottom: "1px solid #E8DFD6", fontSize: "15px", fontWeight: "600", color: "#161414" }}>
Follow
</p>
<div style={{ display: "flex", gap: "10px" }}>
<a href="https://www.linkedin.com/company/commuttr/posts/?feedView=all" target="_blank" rel="noopener noreferrer" aria-label="Commuttr on LinkedIn" style={{ width: "44px", height: "44px", borderRadius: "50%", background: "#161414", color: "#FAF4EE", display: "grid", placeItems: "center" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
<rect x="3" y="3" width="18" height="18" rx="4">

</rect>
<path d="M8 11v6M8 7.5v.01M12 17v-6M12 13.5a2.5 2.5 0 0 1 5 0V17">

</path>
</svg>
</a>
<a href="https://www.instagram.com/p/DbiYzVECBAw/" target="_blank" rel="noopener noreferrer" aria-label="Commuttr on Instagram" style={{ width: "44px", height: "44px", borderRadius: "50%", background: "#161414", color: "#FAF4EE", display: "grid", placeItems: "center" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
<rect x="3" y="3" width="18" height="18" rx="5">

</rect>
<circle cx="12" cy="12" r="4">

</circle>
<path d="M17.5 6.5v.01">

</path>
</svg>
</a>
<a href="https://www.facebook.com/profile.php?id=61591064297485" target="_blank" rel="noopener noreferrer" aria-label="Commuttr on Facebook" style={{ width: "44px", height: "44px", borderRadius: "50%", background: "#161414", color: "#FAF4EE", display: "grid", placeItems: "center" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
<path d="M15 3h-2a4 4 0 0 0-4 4v3H7v4h2v7h4v-7h3l1-4h-4V8a1 1 0 0 1 1-1h3z">

</path>
</svg>
</a>
</div>
</div>
</div>
<div className="card" style={{ flex: "1 1 300px", padding: "24px", alignSelf: "flex-start" }}>
<p style={{ margin: "0 0 6px", fontSize: "15px", fontWeight: "600" }}>
Plan your next trip
</p>
<p style={{ margin: "0 0 16px", fontSize: "14px", lineHeight: "1.5", color: "#665F5C" }}>
Plan smarter journeys and see live disruptions, no sign-up needed.
</p>
<div style={{ display: "grid", gap: "8px" }}>
<a href={APP_LINKS.web} style={{ padding: "12px 16px", borderRadius: "12px", background: "#FF4A0A", color: "#FFFFFF", fontSize: "14px", fontWeight: "500" }}>
Try Commuttr →
</a>
{" "}
<a href="/api" style={{ padding: "12px 16px", borderRadius: "12px", background: "#FAF4EE", fontSize: "14px", fontWeight: "500" }}>
See API packages →
</a>
</div>
</div>
</div>
<img src={wordmarkDark} alt="" aria-hidden="true" style={{ display: "block", width: "100%", height: "auto", margin: "80px 0 0" }} />
<div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "12px", marginTop: "32px", paddingTop: "20px", borderTop: "1px solid #E8DFD6", fontSize: "13px", color: "#665F5C" }}>
<span>
South Africa · hello@commuttr.co.za
</span>
<span>
© {YEAR} Payb4 (Pty) Ltd, trading as Commuttr · Reg. 2025/858120/07 · Cape Town
</span>
</div>
</div>
</footer>
</>
  )
}

/** Page frame with the shared nav and footer, in the redesign's colours and type. */
export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
<div className="cm-home">
<div style={{ fontFamily: "Lexend, -apple-system, system-ui, sans-serif", fontWeight: "400", color: "#161414", background: "#FAF4EE", width: "100%", WebkitFontSmoothing: "antialiased" }}>
<SiteNav />
<main>{children}</main>
<SiteFooter />
</div>
</div>
  )
}
