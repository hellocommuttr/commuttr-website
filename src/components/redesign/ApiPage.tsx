// Ported from the Commuttr website redesign (design canvas). Styles live in the matching .css file.
import * as React from "react"
import wordmarkDark from "@/assets/redesign/wordmark-dark.png"
import "./ApiPage.css"
import { BuyButton } from "./BuyKey"
import { EnquiryButton } from "./EnterpriseEnquiry"

// Evaluated when the page loads, so the footer always shows the current year.
const YEAR = new Date().getFullYear()

export function ApiPage() {
  const [menuOpen, setMenuOpen] = React.useState(false)
  const menuExpanded = menuOpen ? "true" : "false"
  const openMenu = () => setMenuOpen(true)
  const closeMenu = () => setMenuOpen(false)

  return (
<div className="cm-api">
<div style={{ fontFamily: "Lexend, -apple-system, system-ui, sans-serif", fontWeight: "400", color: "#161414", background: "#FAF4EE", width: "100%", WebkitFontSmoothing: "antialiased" }}>
{/* NAV */}
<header style={{ position: "sticky", top: "0", zIndex: "10", padding: "16px" }}>
<nav aria-label="Main" style={{ maxWidth: "1408px", margin: "0 auto", minHeight: "72px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", padding: "0 12px 0 24px", borderRadius: "36px", background: "rgba(250,244,238,.82)", backdropFilter: "saturate(180%) blur(20px)", WebkitBackdropFilter: "saturate(180%) blur(20px)", boxShadow: "0 0 0 1px rgba(22,20,20,.06)" }}>
<a href="/" style={{ display: "flex", alignItems: "center", gap: "12px" }}>
<img src={wordmarkDark} alt="Commuttr home" style={{ height: "26px", width: "auto", display: "block" }} />
<span style={{ padding: "4px 10px", borderRadius: "8px", background: "#E8DFD6", fontSize: "12px", fontWeight: "500", color: "#4A4441" }}>
API
</span>
</a>
<div className="nav-links" style={{ display: "flex", gap: "28px", fontSize: "14px", fontWeight: "500", color: "#665F5C" }}>
<a href="#sources">
Sources
</a>
<a href="#how-credits">
How credits work
</a>
<a href="#pricing">
Pricing
</a>
<a href="#costs">
Credit costs
</a>
<a href="#webhooks">
Webhooks
</a>
<a href="/docs">
Docs
</a>
<a href="#api-faq">
FAQ
</a>
</div>
<div className="nav-cta" style={{ display: "flex", alignItems: "center", gap: "4px" }}>
<a href="/" style={{ padding: "12px 16px", fontSize: "14px", fontWeight: "500", color: "#665F5C" }}>
Commuttr home
</a>
{" "}
<a href="#pricing" style={{ padding: "13px 18px", borderRadius: "999px", background: "#FF4A0A", color: "#FFFFFF", fontSize: "14px", fontWeight: "500" }}>
Get API access →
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
<a href="#how-credits" onClick={closeMenu} className="j" style={{ padding: "18px 0", borderBottom: "1px solid #E8DFD6", fontSize: "26px", fontWeight: "500", letterSpacing: "-0.03em" }}>
How credits work
</a>
{" "}
<a href="#pricing" onClick={closeMenu} className="j" style={{ padding: "18px 0", borderBottom: "1px solid #E8DFD6", fontSize: "26px", fontWeight: "500", letterSpacing: "-0.03em" }}>
Pricing
</a>
{" "}
<a href="#costs" onClick={closeMenu} className="j" style={{ padding: "18px 0", borderBottom: "1px solid #E8DFD6", fontSize: "26px", fontWeight: "500", letterSpacing: "-0.03em" }}>
Credit costs
</a>
{" "}
<a href="#webhooks" onClick={closeMenu} className="j" style={{ padding: "18px 0", borderBottom: "1px solid #E8DFD6", fontSize: "26px", fontWeight: "500", letterSpacing: "-0.03em" }}>
Webhooks
</a>
{" "}
<a href="/docs" className="j" style={{ padding: "18px 0", borderBottom: "1px solid #E8DFD6", fontSize: "26px", fontWeight: "500", letterSpacing: "-0.03em" }}>
API docs
</a>
{" "}
<a href="#api-faq" onClick={closeMenu} className="j" style={{ padding: "18px 0", borderBottom: "1px solid #E8DFD6", fontSize: "26px", fontWeight: "500", letterSpacing: "-0.03em" }}>
FAQ
</a>
{" "}
<a href="/" className="j" style={{ padding: "18px 0", borderBottom: "1px solid #E8DFD6", fontSize: "26px", fontWeight: "500", letterSpacing: "-0.03em" }}>
Commuttr home
</a>
</nav>
<a href="#pricing" onClick={closeMenu} style={{ margin: "auto 8px 8px", padding: "18px", borderRadius: "999px", background: "#FF4A0A", color: "#FFFFFF", textAlign: "center", fontSize: "16px", fontWeight: "500" }}>
Get API access →
</a>
</div>
</>
)}
{/* HERO */}
<section style={{ padding: "0 16px" }}>
<div className="stage" style={{ position: "relative", maxWidth: "1408px", margin: "0 auto", borderRadius: "32px", overflow: "hidden", background: "radial-gradient(120% 90% at 50% 0%, #3A2219 0%, #161414 60%, #0E0D0D 100%)", color: "#FAF4EE", padding: "104px 24px 96px", textAlign: "center" }}>
<p style={{ margin: "0 0 18px", fontSize: "13px", fontWeight: "500", letterSpacing: "0.08em", color: "#FF7A45" }}>
COMMUTTR DISRUPTIONS API
</p>
<h1 style={{ maxWidth: "900px", margin: "0 auto", fontSize: "clamp(40px, 5vw, 68px)", lineHeight: "1.05", letterSpacing: "-0.045em" }}>
Know the moment your people's commute is{" "}
<span style={{ color: "#FF4A0A" }}>
disrupted
</span>
</h1>
<p style={{ maxWidth: "640px", margin: "24px auto 0", fontSize: "18px", lineHeight: "1.55", color: "rgba(250,244,238,.72)" }}>
We turn operator media releases and live rider reports into one disruption feed. We push it for the routes your staff, students or customers use straight to your systems. You pay for alerts that matter, not for checking when nothing has changed.
</p>
<div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px", marginTop: "36px" }}>
<a href="#pricing" style={{ padding: "15px 22px", borderRadius: "999px", background: "#FF4A0A", color: "#FFFFFF", fontSize: "15px", fontWeight: "500" }}>
See pricing →
</a>
{" "}
<a href="/docs" style={{ padding: "15px 22px", borderRadius: "999px", background: "#FAF4EE", color: "#161414", fontSize: "15px", fontWeight: "500" }}>
Read API docs
</a>
</div>
</div>
</section>
{/* SOURCES */}
<section id="sources" style={{ padding: "96px 16px 0" }}>
<div style={{ maxWidth: "1240px", margin: "0 auto" }}>
<p style={{ margin: "0 0 14px", fontSize: "13px", fontWeight: "500", letterSpacing: "0.08em", color: "#B83300" }}>
WHAT YOU'RE BUYING
</p>
<h2 style={{ maxWidth: "760px", fontSize: "clamp(30px, 3vw, 44px)", lineHeight: "1.1", letterSpacing: "-0.035em" }}>
Two sources, one feed
</h2>
<p style={{ maxWidth: "680px", margin: "16px 0 0", fontSize: "17px", lineHeight: "1.55", color: "#665F5C" }}>
Official announcements are scattered across operator websites, media releases and social posts. Riders often know first. We bring both together, so you build on one clean feed.
</p>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(380px, 100%), 1fr))", gap: "16px", marginTop: "40px" }}>
<div className="card" style={{ padding: "32px", display: "flex", flexDirection: "column", gap: "12px" }}>
<h3 style={{ fontSize: "24px", letterSpacing: "-0.03em" }}>
Operator releases
</h3>
<p style={{ margin: "0", color: "#665F5C", lineHeight: "1.6", fontSize: "16px" }}>
Media releases, service notices and planned-works announcements from Metrorail, MyCiTi and Golden Arrow.
</p>
<ul style={{ margin: "8px 0 0", padding: "16px 0 0", borderTop: "1px solid #E8DFD6", listStyle: "none", display: "grid", gap: "10px", fontSize: "15px", color: "#3D3836" }}>
<li style={{ display: "flex", gap: "10px" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF4A0A" strokeWidth="2.4" strokeLinecap="round" style={{ flex: "0 0 auto", marginTop: "2px" }}>
<path d="M5 12l5 5 9-10">

</path>
</svg>
Matched to the routes and stops they affect
</li>
<li style={{ display: "flex", gap: "10px" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF4A0A" strokeWidth="2.4" strokeLinecap="round" style={{ flex: "0 0 auto", marginTop: "2px" }}>
<path d="M5 12l5 5 9-10">

</path>
</svg>
Severity and times in a consistent format
</li>
<li style={{ display: "flex", gap: "10px" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF4A0A" strokeWidth="2.4" strokeLinecap="round" style={{ flex: "0 0 auto", marginTop: "2px" }}>
<path d="M5 12l5 5 9-10">

</path>
</svg>
Planned works announced in advance, so you can plan ahead
</li>
</ul>
</div>
<div className="card" style={{ padding: "32px", display: "flex", flexDirection: "column", gap: "12px" }}>
<h3 style={{ fontSize: "24px", letterSpacing: "-0.03em" }}>
Rider reports
</h3>
<p style={{ margin: "0", color: "#665F5C", lineHeight: "1.6", fontSize: "16px" }}>
Live reports from Commuttr riders on the platform, at the stop and on the bus.
</p>
<ul style={{ margin: "8px 0 0", padding: "16px 0 0", borderTop: "1px solid #E8DFD6", listStyle: "none", display: "grid", gap: "10px", fontSize: "15px", color: "#3D3836" }}>
<li style={{ display: "flex", gap: "10px" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF4A0A" strokeWidth="2.4" strokeLinecap="round" style={{ flex: "0 0 auto", marginTop: "2px" }}>
<path d="M5 12l5 5 9-10">

</path>
</svg>
Often minutes ahead of official news
</li>
<li style={{ display: "flex", gap: "10px" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF4A0A" strokeWidth="2.4" strokeLinecap="round" style={{ flex: "0 0 auto", marginTop: "2px" }}>
<path d="M5 12l5 5 9-10">

</path>
</svg>
Grouped and corroborated before it counts as confirmed
</li>
<li style={{ display: "flex", gap: "10px" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF4A0A" strokeWidth="2.4" strokeLinecap="round" style={{ flex: "0 0 auto", marginTop: "2px" }}>
<path d="M5 12l5 5 9-10">

</path>
</svg>
Report counts shown on every alert
</li>
</ul>
</div>
</div>
<p style={{ margin: "20px 0 0", fontSize: "15px", color: "#665F5C" }}>
When both sources describe the same problem, they merge into one incident. You get one alert, not two.
</p>
</div>
</section>
{/* HOW CREDITS WORK */}
<section id="how-credits" style={{ padding: "96px 16px" }}>
<div style={{ maxWidth: "1240px", margin: "0 auto" }}>
<p style={{ margin: "0 0 14px", fontSize: "13px", fontWeight: "500", letterSpacing: "0.08em", color: "#B83300" }}>
HOW CREDITS WORK
</p>
<h2 style={{ maxWidth: "760px", fontSize: "clamp(30px, 3vw, 44px)", lineHeight: "1.1", letterSpacing: "-0.035em" }}>
Credits pay for news, not for asking
</h2>
<p style={{ maxWidth: "720px", margin: "16px 0 0", fontSize: "17px", lineHeight: "1.6", color: "#665F5C" }}>
A credit is a unit of usage. Each new incident we deliver and each lookup you make uses a set number of credits from your daily allowance. Credits reset every day at 00:00 SAST.
</p>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))", gap: "16px", marginTop: "48px" }}>
<div className="card" style={{ padding: "28px" }}>
<p className="j" style={{ margin: "0", fontSize: "40px", fontWeight: "600", letterSpacing: "-0.04em", color: "#FF4A0A" }}>
Push
</p>
<h3 style={{ margin: "20px 0 8px", fontSize: "20px", letterSpacing: "-0.02em" }}>
We tell you, the moment it happens
</h3>
<p style={{ margin: "0", color: "#665F5C", lineHeight: "1.55" }}>
Register a webhook and the routes, stations or hubs your people use. When an operator announces a disruption or riders report one on those routes, we send it to your server within seconds.
</p>
</div>
<div className="card" style={{ padding: "28px" }}>
<p className="j" style={{ margin: "0", fontSize: "40px", fontWeight: "600", letterSpacing: "-0.04em", color: "#FF4A0A" }}>
Filtered
</p>
<h3 style={{ margin: "20px 0 8px", fontSize: "20px", letterSpacing: "-0.02em" }}>
Only when your people are affected
</h3>
<p style={{ margin: "0", color: "#665F5C", lineHeight: "1.55" }}>
We match each disruption to your subscribed routes before sending. A delay across town that touches none of your workers never reaches you and costs nothing.
</p>
</div>
<div className="card" style={{ padding: "28px" }}>
<p className="j" style={{ margin: "0", fontSize: "40px", fontWeight: "600", letterSpacing: "-0.04em", color: "#FF4A0A" }}>
0
</p>
<h3 style={{ margin: "20px 0 8px", fontSize: "20px", letterSpacing: "-0.02em" }}>
Quiet days cost nothing
</h3>
<p style={{ margin: "0", color: "#665F5C", lineHeight: "1.55" }}>
No polling every few seconds to hear "nothing changed". If transport runs smoothly, your credit balance doesn't move.
</p>
</div>
</div>
</div>
</section>
{/* PRICING */}
<section id="pricing" style={{ background: "#F4EDE5", padding: "96px 16px" }}>
<div style={{ maxWidth: "1240px", margin: "0 auto", textAlign: "center" }}>
<p style={{ margin: "0 0 14px", fontSize: "13px", fontWeight: "500", letterSpacing: "0.08em", color: "#B83300" }}>
API PACKAGES
</p>
<h2 style={{ fontSize: "clamp(30px, 3vw, 44px)", lineHeight: "1.1", letterSpacing: "-0.035em" }}>
Start free. Scale as your workforce grows.
</h2>
<p style={{ maxWidth: "640px", margin: "16px auto 0", fontSize: "17px", lineHeight: "1.55", color: "#665F5C" }}>
Every package includes webhooks and REST access. Credits reset daily at 00:00 SAST. Prices in rand, billed monthly. No VAT is added. Cancel any time.
</p>
</div>
<div style={{ maxWidth: "1320px", margin: "48px auto 0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(270px, 100%), 1fr))", gap: "16px", alignItems: "stretch" }}>
<div className="card tier" style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "14px" }}>
<h3 style={{ fontSize: "22px", letterSpacing: "-0.03em" }}>
Developer
</h3>
<p style={{ margin: "0", color: "#665F5C", lineHeight: "1.5", fontSize: "15px" }}>
Build and test your integration.
</p>
<p className="j" style={{ margin: "6px 0 0", fontSize: "40px", fontWeight: "600", letterSpacing: "-0.045em" }}>
Free
</p>
<ul style={{ margin: "6px 0 0", padding: "18px 0 0", borderTop: "1px solid #E8DFD6", listStyle: "none", display: "grid", gap: "11px", fontSize: "14px", color: "#3D3836" }}>
<li style={{ display: "flex", gap: "10px" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF4A0A" strokeWidth="2.4" strokeLinecap="round" style={{ flex: "0 0 auto" }}>
<path d="M5 12l5 5 9-10">

</path>
</svg>
50 credits a day
</li>
<li style={{ display: "flex", gap: "10px" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF4A0A" strokeWidth="2.4" strokeLinecap="round" style={{ flex: "0 0 auto" }}>
<path d="M5 12l5 5 9-10">

</path>
</svg>
1 monitored route
</li>
<li style={{ display: "flex", gap: "10px" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF4A0A" strokeWidth="2.4" strokeLinecap="round" style={{ flex: "0 0 auto" }}>
<path d="M5 12l5 5 9-10">

</path>
</svg>
Test mode at 0 credits
</li>
<li style={{ display: "flex", gap: "10px" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF4A0A" strokeWidth="2.4" strokeLinecap="round" style={{ flex: "0 0 auto" }}>
<path d="M5 12l5 5 9-10">

</path>
</svg>
Personal and non-commercial use
</li>
</ul>
<BuyButton plan="developer" fallbackHref="mailto:hello@commuttr.co.za?subject=Commuttr%20API%3A%20Developer%20key" style={{ marginTop: "auto", padding: "14px", borderRadius: "999px", background: "#161414", color: "#FFFFFF", textAlign: "center", fontSize: "15px", fontWeight: "500" }}>
Get a free key
</BuyButton>
</div>
<div className="card tier" style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "14px" }}>
<h3 style={{ fontSize: "22px", letterSpacing: "-0.03em" }}>
Professional
</h3>
<p style={{ margin: "0", color: "#665F5C", lineHeight: "1.5", fontSize: "15px" }}>
Small teams and internal tools.
</p>
<p className="j" style={{ margin: "6px 0 0", fontSize: "40px", fontWeight: "600", letterSpacing: "-0.045em" }}>
R249
<span style={{ fontFamily: "Lexend, sans-serif", fontSize: "14px", fontWeight: "400", letterSpacing: "0", color: "#665F5C" }}>
{" "}/month
</span>
</p>
<ul style={{ margin: "6px 0 0", padding: "18px 0 0", borderTop: "1px solid #E8DFD6", listStyle: "none", display: "grid", gap: "11px", fontSize: "14px", color: "#3D3836" }}>
<li style={{ display: "flex", gap: "10px" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF4A0A" strokeWidth="2.4" strokeLinecap="round" style={{ flex: "0 0 auto" }}>
<path d="M5 12l5 5 9-10">

</path>
</svg>
200 credits a day
</li>
<li style={{ display: "flex", gap: "10px" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF4A0A" strokeWidth="2.4" strokeLinecap="round" style={{ flex: "0 0 auto" }}>
<path d="M5 12l5 5 9-10">

</path>
</svg>
Up to 3 monitored routes
</li>
<li style={{ display: "flex", gap: "10px" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF4A0A" strokeWidth="2.4" strokeLinecap="round" style={{ flex: "0 0 auto" }}>
<path d="M5 12l5 5 9-10">

</path>
</svg>
Webhook alerts
</li>
<li style={{ display: "flex", gap: "10px" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF4A0A" strokeWidth="2.4" strokeLinecap="round" style={{ flex: "0 0 auto" }}>
<path d="M5 12l5 5 9-10">

</path>
</svg>
Internal business use
</li>
</ul>
<BuyButton plan="professional" fallbackHref="mailto:hello@commuttr.co.za?subject=Commuttr%20API%3A%20Professional" style={{ marginTop: "auto", padding: "14px", borderRadius: "999px", background: "#161414", color: "#FFFFFF", textAlign: "center", fontSize: "15px", fontWeight: "500" }}>
Get Professional
</BuyButton>
</div>
<div className="tier" style={{ padding: "28px", borderRadius: "24px", background: "#161414", color: "#FAF4EE", display: "flex", flexDirection: "column", gap: "14px", boxShadow: "0 0 0 2px #FF4A0A" }}>
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px" }}>
<h3 style={{ fontSize: "22px", letterSpacing: "-0.03em" }}>
Business
</h3>
<span style={{ fontSize: "13px", fontWeight: "500", color: "#FF7A45" }}>
Most popular
</span>
</div>
<p style={{ margin: "0", color: "rgba(250,244,238,.7)", lineHeight: "1.5", fontSize: "15px" }}>
Employers protecting staff on set routes.
</p>
<p className="j" style={{ margin: "6px 0 0", fontSize: "40px", fontWeight: "600", letterSpacing: "-0.045em" }}>
R2,499
<span style={{ fontFamily: "Lexend, sans-serif", fontSize: "14px", fontWeight: "400", letterSpacing: "0", color: "rgba(250,244,238,.6)" }}>
{" "}/month
</span>
</p>
<ul style={{ margin: "6px 0 0", padding: "18px 0 0", borderTop: "1px solid rgba(250,244,238,.14)", listStyle: "none", display: "grid", gap: "11px", fontSize: "14px", color: "rgba(250,244,238,.88)" }}>
<li style={{ display: "flex", gap: "10px" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF4A0A" strokeWidth="2.4" strokeLinecap="round" style={{ flex: "0 0 auto" }}>
<path d="M5 12l5 5 9-10">

</path>
</svg>
1,000 credits a day
</li>
<li style={{ display: "flex", gap: "10px" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF4A0A" strokeWidth="2.4" strokeLinecap="round" style={{ flex: "0 0 auto" }}>
<path d="M5 12l5 5 9-10">

</path>
</svg>
Up to 10 sites and 10 routes
</li>
<li style={{ display: "flex", gap: "10px" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF4A0A" strokeWidth="2.4" strokeLinecap="round" style={{ flex: "0 0 auto" }}>
<path d="M5 12l5 5 9-10">

</path>
</svg>
Up to 100 workers across your sites
</li>
<li style={{ display: "flex", gap: "10px" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF4A0A" strokeWidth="2.4" strokeLinecap="round" style={{ flex: "0 0 auto" }}>
<path d="M5 12l5 5 9-10">

</path>
</svg>
Severity filters and commute impact
</li>
<li style={{ display: "flex", gap: "10px" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF4A0A" strokeWidth="2.4" strokeLinecap="round" style={{ flex: "0 0 auto" }}>
<path d="M5 12l5 5 9-10">

</path>
</svg>
Email support
</li>
</ul>
<BuyButton plan="business" fallbackHref="mailto:hello@commuttr.co.za?subject=Commuttr%20API%3A%20Business" style={{ marginTop: "auto", padding: "14px", borderRadius: "999px", background: "#FF4A0A", color: "#FFFFFF", textAlign: "center", fontSize: "15px", fontWeight: "500" }}>
Get Business
</BuyButton>
</div>
<div className="card tier" style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "14px" }}>
<h3 style={{ fontSize: "22px", letterSpacing: "-0.03em" }}>
Enterprise
</h3>
<p style={{ margin: "0", color: "#665F5C", lineHeight: "1.5", fontSize: "15px" }}>
For more than 100 workers or 10 sites, or no developers. One contract, priced by site.
</p>
<p className="j" style={{ margin: "6px 0 0", fontSize: "40px", fontWeight: "600", letterSpacing: "-0.045em" }}>
R9,999
<span style={{ fontFamily: "Lexend, sans-serif", fontSize: "14px", fontWeight: "400", letterSpacing: "0", color: "#665F5C" }}>
{" "}/month platform fee
</span>
</p>
<ul style={{ margin: "6px 0 0", padding: "18px 0 0", borderTop: "1px solid #E8DFD6", listStyle: "none", display: "grid", gap: "11px", fontSize: "14px", color: "#3D3836" }}>
<li style={{ display: "flex", gap: "10px" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF4A0A" strokeWidth="2.4" strokeLinecap="round" style={{ flex: "0 0 auto" }}>
<path d="M5 12l5 5 9-10">

</path>
</svg>
Your first 10 sites included
</li>
<li style={{ display: "flex", gap: "10px" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF4A0A" strokeWidth="2.4" strokeLinecap="round" style={{ flex: "0 0 auto" }}>
<path d="M5 12l5 5 9-10">

</path>
</svg>
Extra sites from R150 each a month
</li>
<li style={{ display: "flex", gap: "10px" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF4A0A" strokeWidth="2.4" strokeLinecap="round" style={{ flex: "0 0 auto" }}>
<path d="M5 12l5 5 9-10">

</path>
</svg>
Unlimited workers and routes
</li>
<li style={{ display: "flex", gap: "10px" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF4A0A" strokeWidth="2.4" strokeLinecap="round" style={{ flex: "0 0 auto" }}>
<path d="M5 12l5 5 9-10">

</path>
</svg>
Fair-use credits, not a daily cap
</li>
<li style={{ display: "flex", gap: "10px" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF4A0A" strokeWidth="2.4" strokeLinecap="round" style={{ flex: "0 0 auto" }}>
<path d="M5 12l5 5 9-10">

</path>
</svg>
Customer-facing use on approval
</li>
<li style={{ display: "flex", gap: "10px" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF4A0A" strokeWidth="2.4" strokeLinecap="round" style={{ flex: "0 0 auto" }}>
<path d="M5 12l5 5 9-10">

</path>
</svg>
Set up for you, with a dashboard: no code needed
</li>
<li style={{ display: "flex", gap: "10px" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF4A0A" strokeWidth="2.4" strokeLinecap="round" style={{ flex: "0 0 auto" }}>
<path d="M5 12l5 5 9-10">

</path>
</svg>
Priority support
</li>
</ul>
<EnquiryButton fallbackHref="mailto:hello@commuttr.co.za?subject=Commuttr%20API%3A%20Enterprise" style={{ marginTop: "auto", padding: "14px", borderRadius: "999px", background: "#161414", color: "#FFFFFF", textAlign: "center", fontSize: "15px", fontWeight: "500" }}>
Talk to sales
</EnquiryButton>
</div>
</div>
<div className="card" style={{ maxWidth: "1320px", margin: "16px auto 0", padding: "12px 0 28px", display: "flex", flexWrap: "wrap", gap: "8px 48px" }}>
<div style={{ flex: "1.4 1 520px", minWidth: "0", overflowX: "auto" }}>
<table style={{ width: "100%", minWidth: "480px", borderCollapse: "collapse", fontSize: "15px" }}>
<caption style={{ textAlign: "left", padding: "18px 24px 6px", fontSize: "17px", fontWeight: "500" }}>
Enterprise site pricing
</caption>
<tbody>
<tr style={{ borderTop: "1px solid #E8DFD6" }}>
<td style={{ padding: "16px 24px", fontWeight: "500" }}>
Platform fee
</td>
<td style={{ padding: "16px 24px", color: "#665F5C" }}>
Includes your first 10 sites
</td>
<td style={{ padding: "16px 24px", textAlign: "right", fontWeight: "500" }}>
R9,999 /month
</td>
</tr>
<tr style={{ borderTop: "1px solid #E8DFD6" }}>
<td style={{ padding: "16px 24px", fontWeight: "500" }}>
Sites 11 to 100
</td>
<td style={{ padding: "16px 24px", color: "#665F5C" }}>
Per site
</td>
<td style={{ padding: "16px 24px", textAlign: "right", fontWeight: "500" }}>
R400 /month each
</td>
</tr>
<tr style={{ borderTop: "1px solid #E8DFD6" }}>
<td style={{ padding: "16px 24px", fontWeight: "500" }}>
Sites 101 to 500
</td>
<td style={{ padding: "16px 24px", color: "#665F5C" }}>
Per site
</td>
<td style={{ padding: "16px 24px", textAlign: "right", fontWeight: "500" }}>
R250 /month each
</td>
</tr>
<tr style={{ borderTop: "1px solid #E8DFD6" }}>
<td style={{ padding: "16px 24px", fontWeight: "500" }}>
Sites 501 and up
</td>
<td style={{ padding: "16px 24px", color: "#665F5C" }}>
Per site
</td>
<td style={{ padding: "16px 24px", textAlign: "right", fontWeight: "500" }}>
R150 /month each
</td>
</tr>
</tbody>
</table>
<p style={{ margin: "14px 24px 0", fontSize: "14px", color: "#665F5C" }}>
Example: 300 Cape Town sites come to about R96,000 a month, on one contract and one invoice.
</p>
</div>
<div style={{ flex: "1 1 340px", padding: "24px 24px 0", display: "flex", flexWrap: "wrap", gap: "24px", alignContent: "flex-start" }}>
<div style={{ flex: "1 1 220px" }}>
<p style={{ margin: "0 0 6px", fontSize: "15px", fontWeight: "500" }}>
What counts as a site
</p>
<p style={{ margin: "0", fontSize: "14px", lineHeight: "1.55", color: "#665F5C" }}>
One workplace address and a 2 km radius, such as a store, depot or office.
</p>
</div>
<div style={{ flex: "1 1 220px" }}>
<p style={{ margin: "0 0 6px", fontSize: "15px", fontWeight: "500" }}>
Large sites
</p>
<p style={{ margin: "0", fontSize: "14px", lineHeight: "1.55", color: "#665F5C" }}>
Every 500 staff counts as one site, so a depot with 1,200 staff counts as 3.
</p>
</div>
<div style={{ flex: "1 1 220px" }}>
<p style={{ margin: "0 0 6px", fontSize: "15px", fontWeight: "500" }}>
Start with a pilot
</p>
<p style={{ margin: "0", fontSize: "14px", lineHeight: "1.55", color: "#665F5C" }}>
A 3-month paid pilot on up to 10 sites, then roll out across the region.
</p>
</div>
<div style={{ flex: "1 1 220px" }}>
<p style={{ margin: "0 0 6px", fontSize: "15px", fontWeight: "500" }}>
Pay yearly, save 10%
</p>
<p style={{ margin: "0", fontSize: "14px", lineHeight: "1.55", color: "#665F5C" }}>
Annual contracts paid upfront get 10% off the platform and site fees.
</p>
</div>
</div>
</div>
</section>
{/* CREDIT COSTS */}
<section id="costs" style={{ padding: "96px 16px" }}>
<div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "48px" }}>
<div style={{ flex: "1 1 340px" }}>
<p style={{ margin: "0 0 14px", fontSize: "13px", fontWeight: "500", letterSpacing: "0.08em", color: "#B83300" }}>
CREDIT COSTS
</p>
<h2 style={{ fontSize: "clamp(30px, 3vw, 40px)", lineHeight: "1.12", letterSpacing: "-0.035em" }}>
What each request costs
</h2>
<p style={{ margin: "16px 0 0", fontSize: "17px", lineHeight: "1.55", color: "#665F5C" }}>
Most requests cost 1 credit. Searches across a radius cost more. Anything that tells you nothing new is free.
</p>
<a href="/docs" style={{ display: "inline-block", marginTop: "24px", padding: "13px 20px", borderRadius: "999px", background: "#161414", color: "#FFFFFF", fontSize: "14px", fontWeight: "500" }}>
Full reference in the docs →
</a>
</div>
<div style={{ flex: "1.6 1 560px", minWidth: "0" }}>
<div className="card" style={{ overflowX: "auto" }}>
<table style={{ width: "100%", minWidth: "520px", borderCollapse: "collapse", fontSize: "15px" }}>
<thead>
<tr style={{ textAlign: "left", color: "#665F5C", fontSize: "13px" }}>
<th style={{ padding: "18px 24px", fontWeight: "500" }}>
Request
</th>
<th style={{ padding: "18px 24px", fontWeight: "500" }}>
When you'd use it
</th>
<th style={{ padding: "18px 24px", fontWeight: "500", textAlign: "right" }}>
Credits
</th>
</tr>
</thead>
<tbody>
<tr style={{ borderTop: "1px solid #E8DFD6" }}>
<td style={{ padding: "16px 24px", fontWeight: "500" }}>
Webhook alert delivered
</td>
<td style={{ padding: "16px 24px", color: "#665F5C" }}>
A disruption hits one of your routes
</td>
<td className="j" style={{ padding: "16px 24px", textAlign: "right", fontWeight: "600" }}>
1
</td>
</tr>
<tr style={{ borderTop: "1px solid #E8DFD6" }}>
<td className="mono" style={{ padding: "16px 24px", fontSize: "14px" }}>
GET /status
</td>
<td style={{ padding: "16px 24px", color: "#665F5C" }}>
Network-wide summary by operator
</td>
<td className="j" style={{ padding: "16px 24px", textAlign: "right", fontWeight: "600" }}>
1
</td>
</tr>
<tr style={{ borderTop: "1px solid #E8DFD6" }}>
<td className="mono" style={{ padding: "16px 24px", fontSize: "14px" }}>
GET /routes/search
</td>
<td style={{ padding: "16px 24px", color: "#665F5C" }}>
Find route IDs during setup
</td>
<td className="j" style={{ padding: "16px 24px", textAlign: "right", fontWeight: "600" }}>
1
</td>
</tr>
<tr style={{ borderTop: "1px solid #E8DFD6" }}>
<td className="mono" style={{ padding: "16px 24px", fontSize: "14px" }}>
GET /disruptions
</td>
<td style={{ padding: "16px 24px", color: "#665F5C" }}>
Active disruptions on your routes
</td>
<td className="j" style={{ padding: "16px 24px", textAlign: "right", fontWeight: "600" }}>
1
</td>
</tr>
<tr style={{ borderTop: "1px solid #E8DFD6" }}>
<td className="mono" style={{ padding: "16px 24px", fontSize: "14px" }}>
GET /disruptions/scheduled
</td>
<td style={{ padding: "16px 24px", color: "#665F5C" }}>
Planned works operators have announced
</td>
<td className="j" style={{ padding: "16px 24px", textAlign: "right", fontWeight: "600" }}>
1
</td>
</tr>
<tr style={{ borderTop: "1px solid #E8DFD6" }}>
<td className="mono" style={{ padding: "16px 24px", fontSize: "14px" }}>
GET /disruptions/nearby
</td>
<td style={{ padding: "16px 24px", color: "#665F5C" }}>
Everything within a radius of a site
</td>
<td className="j" style={{ padding: "16px 24px", textAlign: "right", fontWeight: "600" }}>
5
</td>
</tr>
<tr style={{ borderTop: "1px solid #E8DFD6" }}>
<td className="mono" style={{ padding: "16px 24px", fontSize: "14px" }}>
GET /commute-impact
</td>
<td style={{ padding: "16px 24px", color: "#665F5C" }}>
Who in your workforce is affected
</td>
<td className="j" style={{ padding: "16px 24px", textAlign: "right", fontWeight: "600" }}>
5
</td>
</tr>
<tr style={{ borderTop: "1px solid #E8DFD6" }}>
<td style={{ padding: "16px 24px", fontWeight: "500" }}>
Retries, incident updates, 304 responses, test mode
</td>
<td style={{ padding: "16px 24px", color: "#665F5C" }}>
Nothing new to tell you
</td>
<td className="j" style={{ padding: "16px 24px", textAlign: "right", fontWeight: "600", color: "#B83300" }}>
0
</td>
</tr>
</tbody>
</table>
</div>
</div>
</div>
</section>
{/* USAGE AND ACCESS */}
<section id="usage" style={{ background: "#F4EDE5", padding: "96px 16px" }}>
<div style={{ maxWidth: "1240px", margin: "0 auto" }}>
<p style={{ margin: "0 0 14px", fontSize: "13px", fontWeight: "500", letterSpacing: "0.08em", color: "#B83300" }}>
USAGE AND ACCESS
</p>
<h2 style={{ maxWidth: "720px", fontSize: "clamp(30px, 3vw, 40px)", lineHeight: "1.12", letterSpacing: "-0.035em" }}>
Know what each package lets you do
</h2>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "16px", marginTop: "40px" }}>
<div className="card" style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "10px" }}>
<h3 style={{ fontSize: "20px", letterSpacing: "-0.02em" }}>
Internal business use
</h3>
<p style={{ margin: "0", color: "#665F5C", lineHeight: "1.55" }}>
Every paid package covers use inside your organisation: staff alerts, HR and operations dashboards, and planning tools. No approval needed.
</p>
</div>
<div className="card" style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "10px" }}>
<h3 style={{ fontSize: "20px", letterSpacing: "-0.02em" }}>
Customer-facing or resale
</h3>
<p style={{ margin: "0", color: "#665F5C", lineHeight: "1.55" }}>
Showing Commuttr data to people outside your organisation, such as customers or a public app, or reselling it, needs our written approval on an Enterprise plan.
</p>
<EnquiryButton topic="approval" fallbackHref="mailto:hello@commuttr.co.za?subject=Commuttr%20API%3A%20Commercial%20approval" style={{ marginTop: "6px", fontSize: "15px", fontWeight: "500", color: "#B83300" }}>
Request approval →
</EnquiryButton>
</div>
<div className="card" style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "10px" }}>
<h3 style={{ fontSize: "20px", letterSpacing: "-0.02em" }}>
Outgrown Business
</h3>
<p style={{ margin: "0", color: "#665F5C", lineHeight: "1.55" }}>
Business covers up to 10 sites and 100 workers. For your whole workforce, or if you'd rather not build an integration, Enterprise covers every site and we set it up for you.
</p>
</div>
<div className="card" style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "10px" }}>
<h3 style={{ fontSize: "20px", letterSpacing: "-0.02em" }}>
Personal projects
</h3>
<p style={{ margin: "0", color: "#665F5C", lineHeight: "1.55" }}>
Personal, non-commercial projects can use the free Developer key.
</p>
</div>
</div>
</div>
</section>
{/* WEBHOOKS + FAIR BILLING */}
<section id="webhooks" style={{ padding: "0 16px" }}>
<div className="stage" style={{ maxWidth: "1408px", margin: "0 auto", borderRadius: "32px", background: "radial-gradient(90% 90% at 80% 20%, #3A2219 0%, #161414 60%)", color: "#FAF4EE", padding: "88px 64px", display: "flex", flexWrap: "wrap", gap: "56px", alignItems: "center" }}>
<div style={{ flex: "1 1 440px" }}>
<p style={{ margin: "0 0 14px", fontSize: "13px", fontWeight: "500", letterSpacing: "0.08em", color: "#FF7A45" }}>
FAIR BILLING
</p>
<h2 style={{ fontSize: "clamp(30px, 3vw, 44px)", lineHeight: "1.1", letterSpacing: "-0.04em" }}>
One messy morning won't drain your credits
</h2>
<div style={{ marginTop: "36px" }}>
<div style={{ padding: "20px 0", borderTop: "1px solid rgba(250,244,238,.14)" }}>
<h3 style={{ fontSize: "19px", letterSpacing: "-0.02em" }}>
Never charged for retries
</h3>
<p style={{ margin: "6px 0 0", color: "rgba(250,244,238,.66)", lineHeight: "1.55" }}>
If your server is down and we resend the same alert, it still counts once.
</p>
</div>
<div style={{ padding: "20px 0", borderTop: "1px solid rgba(250,244,238,.14)" }}>
<h3 style={{ fontSize: "19px", letterSpacing: "-0.02em" }}>
Updates grouped by incident
</h3>
<p style={{ margin: "6px 0 0", color: "rgba(250,244,238,.66)", lineHeight: "1.55" }}>
Rider reports, the operator's release and the all-clear for one disruption arrive under the same incident ID. You pay 1 credit for the first alert, and updates are free.
</p>
</div>
<div style={{ padding: "20px 0", borderTop: "1px solid rgba(250,244,238,.14)", borderBottom: "1px solid rgba(250,244,238,.14)" }}>
<h3 style={{ fontSize: "19px", letterSpacing: "-0.02em" }}>
You choose the severity
</h3>
<p style={{ margin: "6px 0 0", color: "rgba(250,244,238,.66)", lineHeight: "1.55" }}>
Subscribe to suspensions and major delays only, and skip the minor ones.
</p>
</div>
</div>
</div>
<div className="panel" style={{ flex: "1 1 440px", minWidth: "0", borderRadius: "20px", background: "#0E0D0D", boxShadow: "inset 0 0 0 1px rgba(250,244,238,.08)", padding: "28px", overflowX: "auto" }}>
<p style={{ margin: "0 0 16px", fontSize: "13px", color: "rgba(250,244,238,.5)" }}>
Riders reported it first, then Metrorail confirmed it. Same incident, so no extra credit.
</p>
<pre className="mono" style={{ margin: "0", fontSize: "13px", lineHeight: "1.75", color: "rgba(250,244,238,.86)", whiteSpace: "pre" }}>{"{\n  "}<span style={{ color: "#FF7A45" }}>"event"</span>{": \"disruption.confirmed\",\n  "}<span style={{ color: "#FF7A45" }}>"incident_id"</span>{": \"inc_8F2K41\",\n  "}<span style={{ color: "#FF7A45" }}>"sources"</span>{": {\n    "}<span style={{ color: "#FF7A45" }}>"rider_reports"</span>{": 14,\n    "}<span style={{ color: "#FF7A45" }}>"operator_release"</span>{": {\n      "}<span style={{ color: "#FF7A45" }}>"publisher"</span>{": \"Metrorail Western Cape\",\n      "}<span style={{ color: "#FF7A45" }}>"type"</span>{": \"service_notice\"\n    }\n  },\n  "}<span style={{ color: "#FF7A45" }}>"severity"</span>{": \"major_delay\",\n  "}<span style={{ color: "#FF7A45" }}>"route"</span>{": \"Northern Line\",\n  "}<span style={{ color: "#FF7A45" }}>"summary"</span>{": \"Trains held at Bellville, about 40 min delays\",\n  "}<span style={{ color: "#FF7A45" }}>"affected_workers"</span>{": 23,\n  "}<span style={{ color: "#FF7A45" }}>"credits_used"</span>{": 0\n}"}</pre>
</div>
</div>
</section>
{/* FAQ */}
<section id="api-faq" style={{ padding: "96px 16px" }}>
<div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "48px" }}>
<div style={{ flex: "1 1 340px" }}>
<h2 style={{ fontSize: "clamp(30px, 3vw, 40px)", lineHeight: "1.12", letterSpacing: "-0.035em" }}>
API questions
</h2>
<p style={{ margin: "16px 0 0", fontSize: "17px", lineHeight: "1.55", color: "#665F5C" }}>
Talk to us at{" "}
<a href="mailto:hello@commuttr.co.za" style={{ color: "#B83300" }}>
hello@commuttr.co.za
</a>
.
</p>
</div>
<div style={{ flex: "1.6 1 560px" }}>
<details open style={{ borderTop: "1px solid #E8DFD6", padding: "22px 0" }}>
<summary style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "18px", fontWeight: "500" }}>
Do I need to check for disruptions every few seconds?
<span className="plus" style={{ color: "#FF4A0A", fontSize: "24px", lineHeight: "1" }}>
+
</span>
</summary>
<p style={{ margin: "12px 0 0", color: "#665F5C", lineHeight: "1.6" }}>
No. Disruptions are pushed to your webhook as soon as we verify them, so you never have to poll. Use the REST endpoints for dashboards, or an hourly catch-up in case your server missed an alert.
</p>
</details>
<details style={{ borderTop: "1px solid #E8DFD6", padding: "22px 0" }}>
<summary style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "18px", fontWeight: "500" }}>
Our firewall blocks incoming webhooks. Can we still use the API?
<span className="plus" style={{ color: "#FF4A0A", fontSize: "24px", lineHeight: "1" }}>
+
</span>
</summary>
<p style={{ margin: "12px 0 0", color: "#665F5C", lineHeight: "1.6" }}>
Yes. Poll the active disruptions endpoint with conditional requests. When nothing has changed you get a 304 Not Modified response, which costs 0 credits.
</p>
</details>
<details style={{ borderTop: "1px solid #E8DFD6", padding: "22px 0" }}>
<summary style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "18px", fontWeight: "500" }}>
What happens when I run out of credits?
<span className="plus" style={{ color: "#FF4A0A", fontSize: "24px", lineHeight: "1" }}>
+
</span>
</summary>
<p style={{ margin: "12px 0 0", color: "#665F5C", lineHeight: "1.6" }}>
Metered requests return 429 until your credits reset at 00:00 SAST. Every response carries headers showing your limit, credits remaining and reset time, so you never need to ask.
</p>
</details>
<details style={{ borderTop: "1px solid #E8DFD6", borderBottom: "1px solid #E8DFD6", padding: "22px 0" }}>
<summary style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "18px", fontWeight: "500" }}>
Which operators are covered?
<span className="plus" style={{ color: "#FF4A0A", fontSize: "24px", lineHeight: "1" }}>
+
</span>
</summary>
<p style={{ margin: "12px 0 0", color: "#665F5C", lineHeight: "1.6" }}>
Metrorail, MyCiTi and Golden Arrow, plus reported taxi issues.
</p>
</details>
</div>
</div>
</section>
{/* FOOTER */}
<footer style={{ padding: "72px 16px 24px", background: "radial-gradient(160% 100% at 50% 100%, rgba(255,74,10,.22) 0%, rgba(255,140,90,.12) 35%, rgba(250,244,238,0) 75%), #FAF4EE" }}>
<div style={{ maxWidth: "1376px", margin: "0 auto" }}>
<div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "24px" }}>
<a href="/" style={{ fontSize: "15px", fontWeight: "500" }}>
← Back to Commuttr
</a>
<div style={{ display: "flex", gap: "10px" }}>
<a href="https://www.linkedin.com/company/commuttr/posts/?feedView=all" target="_blank" rel="noopener noreferrer" aria-label="Commuttr on LinkedIn" style={{ width: "44px", height: "44px", borderRadius: "50%", background: "#161414", color: "#FAF4EE", display: "grid", placeItems: "center" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
<rect x="3" y="3" width="18" height="18" rx="4">

</rect>
<path d="M8 11v6M8 7.5v.01M12 17v-6M12 13.5a2.5 2.5 0 0 1 5 0V17">

</path>
</svg>
</a>
{" "}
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
{" "}
<a href="https://www.facebook.com/profile.php?id=61591064297485" target="_blank" rel="noopener noreferrer" aria-label="Commuttr on Facebook" style={{ width: "44px", height: "44px", borderRadius: "50%", background: "#161414", color: "#FAF4EE", display: "grid", placeItems: "center" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
<path d="M15 3h-2a4 4 0 0 0-4 4v3H7v4h2v7h4v-7h3l1-4h-4V8a1 1 0 0 1 1-1h3z">

</path>
</svg>
</a>
</div>
</div>
<img src={wordmarkDark} alt="" aria-hidden="true" style={{ display: "block", width: "100%", height: "auto", margin: "64px 0 0" }} />
<div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "12px", marginTop: "32px", paddingTop: "20px", borderTop: "1px solid #E8DFD6", fontSize: "13px", color: "#665F5C" }}>
<span>
South Africa · hello@commuttr.co.za
</span>
<span style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
<a href="/api/terms">API terms</a>
<a href="/api/manage">Manage or cancel your plan</a>
<a href="/privacy">Privacy policy</a>
</span>
<span>
© {YEAR} Payb4 (Pty) Ltd, trading as Commuttr · Reg. 2025/858120/07 · Cape Town
</span>
</div>
</div>
</footer>
</div>
</div>
  )
}
