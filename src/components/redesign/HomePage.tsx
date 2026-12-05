// Ported from the Commuttr website redesign (design canvas). Styles live in the matching .css file.
import * as React from "react"
import logoAws from "@/assets/redesign/supporter-aws-startups.png"
import logoFsatl from "@/assets/redesign/supporter-fsatl.png"
import logoMicrosoft from "@/assets/redesign/supporter-microsoft-for-startups.webp"
import logoSiliconOverdrive from "@/assets/redesign/supporter-silicon-overdrive.png"
import screenHome from "@/assets/redesign/screen-home.jpg"
import screenJourneys from "@/assets/redesign/screen-journeys.jpg"
import wordmarkDark from "@/assets/redesign/wordmark-dark.png"
import wordmarkLight from "@/assets/redesign/wordmark-light.png"
import "./HomePage.css"
import { APP_LINKS } from "@/data/content"

// Evaluated when the page loads, so the footer always shows the current year.
const YEAR = new Date().getFullYear()

export function HomePage() {
  const [menuOpen, setMenuOpen] = React.useState(false)
  const menuExpanded = menuOpen ? "true" : "false"
  const openMenu = () => setMenuOpen(true)
  const closeMenu = () => setMenuOpen(false)

  return (
<div className="cm-home">
<div style={{ fontFamily: "Lexend, -apple-system, system-ui, sans-serif", fontWeight: "400", color: "#161414", background: "#FAF4EE", width: "100%", WebkitFontSmoothing: "antialiased" }}>
{/* FLOATING NAV */}
<header style={{ position: "sticky", top: "0", zIndex: "10", padding: "16px" }}>
<nav aria-label="Main" style={{ maxWidth: "1408px", margin: "0 auto", minHeight: "72px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px", padding: "0 12px 0 24px", borderRadius: "36px", background: "rgba(250,244,238,.82)", backdropFilter: "saturate(180%) blur(20px)", WebkitBackdropFilter: "saturate(180%) blur(20px)", boxShadow: "0 0 0 1px rgba(22,20,20,.06)" }}>
<a href="#top" style={{ display: "flex", alignItems: "center" }}>
<img src={wordmarkDark} alt="Commuttr home" style={{ height: "26px", width: "auto", display: "block" }} />
</a>
<div className="nav-links" style={{ display: "flex", flexWrap: "wrap", gap: "4px 28px", fontSize: "14px", fontWeight: "500", color: "#665F5C" }}>
<a href="#product" style={{ display: "flex", alignItems: "center", gap: "4px" }}>
Product
<svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
<path d="M6 9l6 6 6-6">

</path>
</svg>
</a>
{" "}
<a href="#how">
How it works
</a>
{" "}
<a href="#disruptions">
Disruptions
</a>
{" "}
<a href="#who" style={{ display: "flex", alignItems: "center", gap: "4px" }}>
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
<a href="#faq">
FAQ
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
<a href="#product" onClick={closeMenu} className="j" style={{ padding: "18px 0", borderBottom: "1px solid #E8DFD6", fontSize: "26px", fontWeight: "500", letterSpacing: "-0.03em" }}>
Product
</a>
{" "}
<a href="#how" onClick={closeMenu} className="j" style={{ padding: "18px 0", borderBottom: "1px solid #E8DFD6", fontSize: "26px", fontWeight: "500", letterSpacing: "-0.03em" }}>
How it works
</a>
{" "}
<a href="#disruptions" onClick={closeMenu} className="j" style={{ padding: "18px 0", borderBottom: "1px solid #E8DFD6", fontSize: "26px", fontWeight: "500", letterSpacing: "-0.03em" }}>
Disruptions
</a>
{" "}
<a href="#who" onClick={closeMenu} className="j" style={{ padding: "18px 0", borderBottom: "1px solid #E8DFD6", fontSize: "26px", fontWeight: "500", letterSpacing: "-0.03em" }}>
Who it's for
</a>
{" "}
<a href="/api" className="j" style={{ padding: "18px 0", borderBottom: "1px solid #E8DFD6", fontSize: "26px", fontWeight: "500", letterSpacing: "-0.03em" }}>
API packages
</a>
{" "}
<a href="#faq" onClick={closeMenu} className="j" style={{ padding: "18px 0", borderBottom: "1px solid #E8DFD6", fontSize: "26px", fontWeight: "500", letterSpacing: "-0.03em" }}>
FAQ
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
{/* HERO: rounded dark stage */}
<section id="top" style={{ padding: "0 16px" }}>
<div style={{ position: "relative", maxWidth: "1408px", margin: "0 auto", borderRadius: "32px", overflow: "hidden", background: "radial-gradient(120% 80% at 50% 0%, #2A2522 0%, #161414 55%, #0E0D0D 100%)", color: "#FAF4EE", padding: "104px 24px 0", textAlign: "center" }} className="hero">
<svg aria-hidden="true" viewBox="0 0 1400 800" preserveAspectRatio="none" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", opacity: ".5" }}>
<path d="M-20 620 C 240 560, 300 380, 520 360 S 860 420, 980 260 S 1260 120, 1420 160" fill="none" stroke="#FF4A0A" strokeWidth="2" strokeDasharray="2 10" strokeLinecap="round">

</path>
<path d="M-20 260 C 200 300, 360 200, 600 230 S 1000 420, 1420 380" fill="none" stroke="#3A3330" strokeWidth="1.5">

</path>
<path d="M200 820 C 260 600, 420 520, 700 520 S 1100 600, 1220 820" fill="none" stroke="#3A3330" strokeWidth="1.5">

</path>
</svg>
<div style={{ position: "relative" }}>
<h1 style={{ maxWidth: "900px", margin: "0 auto", fontSize: "clamp(44px, 5.4vw, 76px)", lineHeight: "1.04", letterSpacing: "-0.045em" }}>
One connected experience for{" "}
<span style={{ color: "#FF4A0A" }}>
every way you move
</span>
</h1>
<p style={{ maxWidth: "620px", margin: "24px auto 0", fontSize: "18px", lineHeight: "1.55", color: "rgba(250,244,238,.72)" }}>
Discover routes, compare transport options, estimate fares and get live disruption reports, so you can navigate public transport with confidence.
</p>
<div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px", marginTop: "36px" }}>
<a href={APP_LINKS.web} style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "15px 22px", borderRadius: "999px", background: "#FF4A0A", color: "#FFFFFF", fontSize: "15px", fontWeight: "500" }}>
Try Commuttr{" "}
<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
<path d="M5 12h14M13 6l6 6-6 6">

</path>
</svg>
</a>
{" "}
<a href="#how" style={{ padding: "15px 22px", borderRadius: "999px", background: "#FAF4EE", color: "#161414", fontSize: "15px", fontWeight: "500" }}>
See how it works
</a>
</div>
<div className="hero-phones" style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", gap: "28px", marginTop: "72px" }}>
<div className="phone" style={{ width: "26%", maxWidth: "300px", marginBottom: "-110px" }}>
<img src={screenHome} alt="Home screen: Where we commuting to, with recommended routes" />
</div>
<div className="phone" style={{ width: "22%", maxWidth: "250px", marginBottom: "-170px" }}>
<img src={screenJourneys} alt="Journeys with a change, Metrorail to MyCiTi, with a Start journey button" />
</div>
</div>
</div>
<div className="strip" style={{ position: "relative", display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: "12px 36px", margin: "0 -24px", padding: "26px 24px", background: "linear-gradient(180deg, rgba(14,13,13,0), rgba(14,13,13,.92) 40%)", fontSize: "22px", fontWeight: "600", letterSpacing: "-0.03em", color: "rgba(250,244,238,.86)" }}>
<span>
Metrorail
</span>
<span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#FF4A0A" }}>

</span>
<span>
MyCiTi
</span>
<span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#FF4A0A" }}>

</span>
<span>
Golden Arrow
</span>
</div>
</div>
</section>
{/* SUPPORTED BY */}
<section aria-labelledby="supported-title" style={{ padding: "56px 16px 8px" }}>
<div style={{ maxWidth: "1408px", margin: "0 auto", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "24px 48px" }}>
<h2 id="supported-title" style={{ flex: "0 0 auto", fontSize: "15px", fontWeight: "500", letterSpacing: "0", color: "#665F5C", fontFamily: "Lexend, sans-serif" }}>
Supported by
</h2>
<div style={{ flex: "1 1 600px", minWidth: "0", overflow: "hidden", WebkitMaskImage: "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)", maskImage: "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)" }}>
<div className="marquee" style={{ display: "flex", gap: "16px", width: "max-content" }}>
<div className="card" style={{ flex: "0 0 260px", height: "128px", display: "grid", placeItems: "center", padding: "22px 32px" }}>
<img src={logoAws} alt="AWS Startups" style={{ maxWidth: "100%", maxHeight: "72px", width: "auto", height: "auto", objectFit: "contain" }} />
</div>
<div className="card" style={{ flex: "0 0 260px", height: "128px", display: "grid", placeItems: "center", padding: "22px 32px" }}>
<img src={logoSiliconOverdrive} alt="Silicon Overdrive" style={{ maxWidth: "100%", maxHeight: "72px", width: "auto", height: "auto", objectFit: "contain" }} />
</div>
<div className="card" style={{ flex: "0 0 260px", height: "128px", display: "grid", placeItems: "center", padding: "22px 32px" }}>
<img src={logoMicrosoft} alt="Microsoft for Startups" style={{ maxWidth: "100%", maxHeight: "72px", width: "auto", height: "auto", objectFit: "contain" }} />
</div>
<div className="card" style={{ flex: "0 0 260px", height: "128px", display: "grid", placeItems: "center", padding: "22px 32px" }}>
<img src={logoFsatl} alt="French South African Tech Labs, Cape Town" style={{ maxWidth: "100%", maxHeight: "72px", width: "auto", height: "auto", objectFit: "contain" }} />
</div>
<div aria-hidden="true" style={{ display: "flex", gap: "16px" }}>
<div className="card" style={{ flex: "0 0 260px", height: "128px", display: "grid", placeItems: "center", padding: "22px 32px" }}>
<img src={logoAws} alt="" style={{ maxWidth: "100%", maxHeight: "72px", width: "auto", height: "auto", objectFit: "contain" }} />
</div>
<div className="card" style={{ flex: "0 0 260px", height: "128px", display: "grid", placeItems: "center", padding: "22px 32px" }}>
<img src={logoSiliconOverdrive} alt="" style={{ maxWidth: "100%", maxHeight: "72px", width: "auto", height: "auto", objectFit: "contain" }} />
</div>
<div className="card" style={{ flex: "0 0 260px", height: "128px", display: "grid", placeItems: "center", padding: "22px 32px" }}>
<img src={logoMicrosoft} alt="" style={{ maxWidth: "100%", maxHeight: "72px", width: "auto", height: "auto", objectFit: "contain" }} />
</div>
<div className="card" style={{ flex: "0 0 260px", height: "128px", display: "grid", placeItems: "center", padding: "22px 32px" }}>
<img src={logoFsatl} alt="" style={{ maxWidth: "100%", maxHeight: "72px", width: "auto", height: "auto", objectFit: "contain" }} />
</div>
</div>
</div>
</div>
</div>
</section>
{/* AUDIENCE CARDS on tinted band */}
<section id="who" style={{ padding: "32px 16px 64px" }}>
<div className="band" style={{ maxWidth: "1408px", margin: "0 auto", borderRadius: "32px", padding: "32px", background: "radial-gradient(267% 100% at 50% 100%, #FFD3BF 0%, #FFE4D8 18%, rgba(255,228,216,0) 72%), #F4EDE5" }}>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "16px" }}>
<div className="card" style={{ padding: "32px", display: "flex", flexDirection: "column", gap: "14px" }}>
<h2 style={{ fontSize: "32px", letterSpacing: "-0.03em" }}>
Commuters
</h2>
<p style={{ margin: "0", color: "#665F5C", lineHeight: "1.55" }}>
Plan everyday travel with complete clarity, accurate routes and fare visibility.
</p>
<ul style={{ margin: "12px 0 0", padding: "20px 0 0", borderTop: "1px solid #E8DFD6", listStyle: "none", display: "grid", gap: "10px", fontSize: "15px", color: "#3D3836" }}>
<li style={{ display: "flex", gap: "10px" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF4A0A" strokeWidth="2.4" strokeLinecap="round">
<path d="M5 12l5 5 9-10">

</path>
</svg>
Discover better routes
</li>
<li style={{ display: "flex", gap: "10px" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF4A0A" strokeWidth="2.4" strokeLinecap="round">
<path d="M5 12l5 5 9-10">

</path>
</svg>
Compare options and estimated costs
</li>
<li style={{ display: "flex", gap: "10px" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF4A0A" strokeWidth="2.4" strokeLinecap="round">
<path d="M5 12l5 5 9-10">

</path>
</svg>
Disruption reports on your route
</li>
</ul>
<a href="#try" style={{ alignSelf: "flex-start", marginTop: "12px", padding: "11px 16px", borderRadius: "999px", background: "#FF4A0A", color: "#FFFFFF", fontSize: "13px", fontWeight: "500" }}>
Start planning →
</a>
</div>
<div className="card" style={{ padding: "32px", display: "flex", flexDirection: "column", gap: "14px" }}>
<h2 style={{ fontSize: "32px", letterSpacing: "-0.03em" }}>
Transport operators
</h2>
<p style={{ margin: "0", color: "#665F5C", lineHeight: "1.55" }}>
Improve route visibility, reach more commuters and support digital transit intelligence.
</p>
<ul style={{ margin: "12px 0 0", padding: "20px 0 0", borderTop: "1px solid #E8DFD6", listStyle: "none", display: "grid", gap: "10px", fontSize: "15px", color: "#3D3836" }}>
<li style={{ display: "flex", gap: "10px" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF4A0A" strokeWidth="2.4" strokeLinecap="round">
<path d="M5 12l5 5 9-10">

</path>
</svg>
Better commuter access to information
</li>
<li style={{ display: "flex", gap: "10px" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF4A0A" strokeWidth="2.4" strokeLinecap="round">
<path d="M5 12l5 5 9-10">

</path>
</svg>
More network and route visibility
</li>
<li style={{ display: "flex", gap: "10px" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF4A0A" strokeWidth="2.4" strokeLinecap="round">
<path d="M5 12l5 5 9-10">

</path>
</svg>
Get service changes to commuters fast
</li>
</ul>
<a href="/partner" style={{ alignSelf: "flex-start", marginTop: "12px", padding: "11px 16px", borderRadius: "999px", background: "#161414", color: "#FFFFFF", fontSize: "13px", fontWeight: "500" }}>
Partner with us →
</a>
</div>
<div className="card" style={{ padding: "32px", display: "flex", flexDirection: "column", gap: "14px" }}>
<h2 style={{ fontSize: "32px", letterSpacing: "-0.03em" }}>
Businesses and institutions
</h2>
<p style={{ margin: "0", color: "#665F5C", lineHeight: "1.55" }}>
Plug into the Commuttr API for live disruption data, and give employees and students reliable transit insight.
</p>
<ul style={{ margin: "12px 0 0", padding: "20px 0 0", borderTop: "1px solid #E8DFD6", listStyle: "none", display: "grid", gap: "10px", fontSize: "15px", color: "#3D3836" }}>
<li style={{ display: "flex", gap: "10px" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF4A0A" strokeWidth="2.4" strokeLinecap="round">
<path d="M5 12l5 5 9-10">

</path>
</svg>
Live disruptions through our API
</li>
<li style={{ display: "flex", gap: "10px" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF4A0A" strokeWidth="2.4" strokeLinecap="round">
<path d="M5 12l5 5 9-10">

</path>
</svg>
Employee mobility planning
</li>
<li style={{ display: "flex", gap: "10px" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF4A0A" strokeWidth="2.4" strokeLinecap="round">
<path d="M5 12l5 5 9-10">

</path>
</svg>
Student travel and commute insight
</li>
<li style={{ display: "flex", gap: "10px" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF4A0A" strokeWidth="2.4" strokeLinecap="round">
<path d="M5 12l5 5 9-10">

</path>
</svg>
Ready for future innovation
</li>
</ul>
<a href="/api" style={{ alignSelf: "flex-start", marginTop: "12px", padding: "11px 16px", borderRadius: "999px", background: "#161414", color: "#FFFFFF", fontSize: "13px", fontWeight: "500" }}>
See API packages →
</a>
</div>
</div>
</div>
</section>
{/* PRODUCT: headline + 3 feature cards on contrast surface */}
<section id="product" style={{ background: "#F4EDE5", padding: "96px 16px 80px" }}>
<div style={{ maxWidth: "1240px", margin: "0 auto", textAlign: "center" }}>
<h2 style={{ fontSize: "clamp(32px, 3.4vw, 48px)", lineHeight: "1.1", letterSpacing: "-0.035em" }}>
Plan with{" "}
<span style={{ color: "#FF4A0A" }}>
clarity
</span>
. Compare every{" "}
<span style={{ color: "#FF4A0A" }}>
fare
</span>
. Know about{" "}
<span style={{ color: "#FF4A0A" }}>
disruptions
</span>
{" "}first.
</h2>
<p style={{ maxWidth: "640px", margin: "18px auto 0", fontSize: "17px", lineHeight: "1.55", color: "#665F5C" }}>
Routes, fares, schedules and service changes are spread across disconnected sources. Commuttr brings Metrorail trains and MyCiTi and Golden Arrow buses into one view.
</p>
</div>
<div style={{ maxWidth: "1240px", margin: "56px auto 0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "16px" }}>
<div className="card" style={{ padding: "12px 12px 28px" }}>
<div style={{ height: "260px", borderRadius: "16px", background: "#FAF4EE", overflow: "hidden", display: "flex", justifyContent: "center", alignItems: "flex-start", paddingTop: "28px" }}>
<div className="phone" style={{ width: "190px", borderWidth: "7px", borderRadius: "34px" }}>
<img src={screenHome} alt="Recommended routes, fastest and cheapest" />
</div>
</div>
<h3 style={{ margin: "24px 16px 8px", fontSize: "22px", letterSpacing: "-0.02em" }}>
Every option, one view
</h3>
<p style={{ margin: "0 16px", color: "#665F5C", lineHeight: "1.55" }}>
Compare routes across buses and trains, with the fastest and cheapest clearly labelled.
</p>
</div>
<div className="card" style={{ padding: "12px 12px 28px" }}>
<div style={{ height: "260px", borderRadius: "16px", background: "#FAF4EE", display: "flex", flexDirection: "column", justifyContent: "center", gap: "10px", padding: "28px" }}>
<div className="card" style={{ padding: "16px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", borderRadius: "16px" }}>
<span style={{ fontSize: "14px", color: "#665F5C" }}>
Metrorail · Northern Line
</span>
<span style={{ fontSize: "22px", fontWeight: "600", letterSpacing: "-0.03em" }}>
R12.00
</span>
</div>
<div className="card" style={{ padding: "16px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", borderRadius: "16px", boxShadow: "0 0 0 2px #FF4A0A, 0 16px 40px -20px rgba(255,74,10,.5)" }}>
<span style={{ fontSize: "14px", color: "#665F5C" }}>
Golden Arrow · 1501
</span>
<span style={{ fontSize: "22px", fontWeight: "600", letterSpacing: "-0.03em", color: "#FF4A0A" }}>
Cheapest
</span>
</div>
<div className="card" style={{ padding: "16px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", borderRadius: "16px" }}>
<span style={{ fontSize: "14px", color: "#665F5C" }}>
Metrorail + MyCiTi 107
</span>
<span style={{ fontSize: "22px", fontWeight: "600", letterSpacing: "-0.03em" }}>
R32.80
</span>
</div>
</div>
<h3 style={{ margin: "24px 16px 8px", fontSize: "22px", letterSpacing: "-0.02em" }}>
Know the fare first
</h3>
<p style={{ margin: "0 16px", color: "#665F5C", lineHeight: "1.55" }}>
Estimate travel costs and budget your commute before you leave home.
</p>
</div>
<div className="card" style={{ padding: "12px 12px 28px" }}>
<div style={{ height: "260px", borderRadius: "16px", background: "#FAF4EE", display: "flex", flexDirection: "column", justifyContent: "center", gap: "10px", padding: "28px" }}>
<div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", padding: "16px 18px", borderRadius: "16px", background: "linear-gradient(90deg, #FF4A0A, #E8962E)", color: "#FFFFFF", boxShadow: "0 16px 32px -16px rgba(255,74,10,.6)" }}>
<span style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "16px", fontWeight: "600" }}>
<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
<path d="M12 3l10 18H2z">

</path>
<path d="M12 10v5M12 18h.01">

</path>
</svg>
3 disruptions near you
</span>
{" "}
<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
<path d="M9 6l6 6-6 6">

</path>
</svg>
</div>
<div className="card" style={{ padding: "14px 16px", borderRadius: "14px", fontSize: "14px", lineHeight: "1.45" }}>
<span style={{ fontWeight: "600" }}>
Metrorail · Northern Line
</span>
<br />
<span style={{ color: "#665F5C" }}>
Special event trains for the Cape Town Festive Lights switch-on
</span>
</div>
<div className="card" style={{ padding: "14px 16px", borderRadius: "14px", fontSize: "14px", lineHeight: "1.45" }}>
<span style={{ fontWeight: "600" }}>
Metrorail and MyCiTi 107
</span>
<br />
<span style={{ color: "#665F5C" }}>
Services affected by Festive Lights road closures
</span>
</div>
</div>
<h3 style={{ margin: "24px 16px 8px", fontSize: "22px", letterSpacing: "-0.02em" }}>
Disruptions, before you leave
</h3>
<p style={{ margin: "0 16px", color: "#665F5C", lineHeight: "1.55" }}>
Commuttr reports delays, closures and service changes on your route, so nothing catches you off guard.
</p>
</div>
</div>
<div style={{ textAlign: "center", marginTop: "40px" }}>
<a href="#app" style={{ display: "inline-block", padding: "13px 20px", borderRadius: "999px", background: "#161414", color: "#FFFFFF", fontSize: "14px", fontWeight: "500" }}>
See the app →
</a>
</div>
</section>
{/* APP RAIL */}
<section id="app" style={{ padding: "96px 0 96px 16px" }}>
<div style={{ maxWidth: "1240px", margin: "0 auto", paddingRight: "16px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "24px" }}>
<div style={{ maxWidth: "640px" }}>
<p style={{ margin: "0 0 14px", fontSize: "13px", fontWeight: "600", letterSpacing: "0.08em", color: "#B83300" }}>
JOURNEY EXPERIENCE
</p>
<h2 style={{ fontSize: "clamp(30px, 3vw, 40px)", lineHeight: "1.1", letterSpacing: "-0.035em" }}>
The commuter experience, redesigned
</h2>
<p style={{ margin: "14px 0 0", fontSize: "17px", lineHeight: "1.55", color: "#665F5C" }}>
Built around the moments that matter: planning the trip, saving your day, riding it live and knowing when something changes.
</p>
</div>
<div style={{ display: "flex", gap: "8px" }}>
<button type="button" aria-label="Previous" style={{ width: "44px", height: "44px", borderRadius: "50%", border: "0", background: "#E8DFD6", color: "#161414", cursor: "pointer", display: "grid", placeItems: "center" }}>
<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
<path d="M15 6l-6 6 6 6">

</path>
</svg>
</button>
<button type="button" aria-label="Next" style={{ width: "44px", height: "44px", borderRadius: "50%", border: "0", background: "#FF4A0A", color: "#FFFFFF", cursor: "pointer", display: "grid", placeItems: "center" }}>
<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
<path d="M9 6l6 6-6 6">

</path>
</svg>
</button>
</div>
</div>
<div className="rail" style={{ maxWidth: "1240px", margin: "40px auto 0", display: "flex", gap: "16px", overflowX: "auto", scrollSnapType: "x mandatory", scrollbarWidth: "none", paddingBottom: "24px" }}>
<div style={{ flex: "0 0 min(380px, 84%)", scrollSnapAlign: "start", borderRadius: "24px", background: "#F4EDE5", overflow: "hidden", position: "relative", height: "520px" }}>
<span style={{ position: "absolute", top: "18px", left: "18px", zIndex: "1", padding: "8px 14px", borderRadius: "999px", background: "#FFFFFF", fontSize: "14px", fontWeight: "500" }}>
Plan your commute
</span>
<div style={{ display: "flex", justifyContent: "center", paddingTop: "72px" }}>
<div className="phone" style={{ width: "250px" }}>
<img src={screenHome} alt="Home screen with recommended routes from My location to Cape Town" />
</div>
</div>
</div>
<div style={{ flex: "0 0 min(380px, 84%)", scrollSnapAlign: "start", borderRadius: "24px", background: "#F4EDE5", overflow: "hidden", position: "relative", height: "520px" }}>
<span style={{ position: "absolute", top: "18px", left: "18px", zIndex: "1", padding: "8px 14px", borderRadius: "999px", background: "#FFFFFF", fontSize: "14px", fontWeight: "500" }}>
Live journey tracking
</span>
<div style={{ position: "absolute", inset: "72px 24px 24px", display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: "12px" }}>
<div className="card" style={{ padding: "22px", borderRadius: "20px" }}>
<p style={{ margin: "0", fontSize: "13px", color: "#665F5C" }}>
Metrorail · Northern Line
</p>
<p className="j" style={{ margin: "8px 0 2px", fontSize: "24px", fontWeight: "600", letterSpacing: "-0.03em" }}>
Next stop: Cape Town
</p>
<p style={{ margin: "0", fontSize: "14px", color: "#B83300" }}>
Departed 05:30 · 66 min trip
</p>
<div style={{ marginTop: "18px", height: "6px", borderRadius: "3px", background: "#E8DFD6" }}>
<div style={{ width: "78%", height: "6px", borderRadius: "3px", background: "#FF4A0A" }}>

</div>
</div>
</div>
<div className="card" style={{ padding: "18px 22px", borderRadius: "20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
<span style={{ fontSize: "14px", color: "#665F5C" }}>
From
</span>
<span style={{ fontSize: "15px", fontWeight: "500" }}>
My location
</span>
</div>
<div className="card" style={{ padding: "18px 22px", borderRadius: "20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
<span style={{ fontSize: "14px", color: "#665F5C" }}>
To
</span>
<span style={{ fontSize: "15px", fontWeight: "500" }}>
Cape Town
</span>
</div>
</div>
</div>
<div style={{ flex: "0 0 min(380px, 84%)", scrollSnapAlign: "start", borderRadius: "24px", background: "#FFE3D6", overflow: "hidden", position: "relative", height: "520px", display: "flex", justifyContent: "center", paddingTop: "72px" }}>
<span style={{ position: "absolute", top: "18px", left: "18px", zIndex: "1", padding: "8px 14px", borderRadius: "999px", background: "#FFFFFF", fontSize: "14px", fontWeight: "500" }}>
Disruptions near you
</span>
<div style={{ alignSelf: "flex-start", width: "100%", padding: "0 24px", display: "grid", gap: "10px" }}>
<div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 18px", borderRadius: "16px", background: "linear-gradient(90deg, #FF4A0A, #E8962E)", color: "#FFFFFF", fontSize: "15px", fontWeight: "500" }}>
<span>
3 live disruptions near you
</span>
<span aria-hidden="true">
›
</span>
</div>
<div className="card" style={{ padding: "16px 18px", borderRadius: "16px", fontSize: "14px", lineHeight: "1.45" }}>
<span style={{ fontWeight: "500" }}>
Metrorail · Northern Line
</span>
<br />
<span style={{ color: "#665F5C" }}>
Special event trains for the Cape Town Festive Lights switch-on, 29 Nov 2026
</span>
</div>
<div className="card" style={{ padding: "16px 18px", borderRadius: "16px", fontSize: "14px", lineHeight: "1.45" }}>
<span style={{ fontWeight: "500" }}>
Metrorail and MyCiTi 107
</span>
<br />
<span style={{ color: "#665F5C" }}>
Services affected by Festive Lights road closures, 29 Nov 2026
</span>
</div>
</div>
</div>
<div style={{ flex: "0 0 min(380px, 84%)", scrollSnapAlign: "start", borderRadius: "24px", background: "#161414", overflow: "hidden", position: "relative", height: "520px", display: "flex", justifyContent: "center", paddingTop: "72px" }}>
<span style={{ position: "absolute", top: "18px", left: "18px", zIndex: "1", padding: "8px 14px", borderRadius: "999px", background: "#FFFFFF", fontSize: "14px", fontWeight: "500" }}>
Journeys with a change
</span>
<div className="phone" style={{ width: "250px", alignSelf: "flex-start", borderColor: "#2E2A28" }}>
<img src={screenJourneys} alt="A Metrorail and MyCiTi journey with one change" />
</div>
</div>
</div>
</section>
{/* PROBLEM: contrast surface, quote-style cards */}
<section id="problem" style={{ background: "#F4EDE5", padding: "96px 16px" }}>
<div style={{ maxWidth: "1240px", margin: "0 auto" }}>
<h2 style={{ maxWidth: "760px", fontSize: "clamp(30px, 3vw, 40px)", lineHeight: "1.12", letterSpacing: "-0.035em" }}>
Public transport is fragmented, unpredictable and disconnected
</h2>
<p style={{ maxWidth: "700px", margin: "16px 0 0", fontSize: "17px", lineHeight: "1.55", color: "#665F5C" }}>
Millions of South Africans rely on public transport every day, yet struggle to find reliable routes, compare options and estimate fares.
</p>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))", gap: "16px", marginTop: "48px" }}>
<div className="card" style={{ padding: "28px" }}>
<p style={{ margin: "0", fontSize: "14px", fontWeight: "600", color: "#B83300" }}>
01
</p>
<h3 style={{ margin: "40px 0 10px", fontSize: "21px", letterSpacing: "-0.02em" }}>
Fragmented information
</h3>
<p style={{ margin: "0", color: "#665F5C", lineHeight: "1.55" }}>
Routes and transport information are spread across disconnected sources.
</p>
</div>
<div className="card" style={{ padding: "28px" }}>
<p style={{ margin: "0", fontSize: "14px", fontWeight: "600", color: "#B83300" }}>
02
</p>
<h3 style={{ margin: "40px 0 10px", fontSize: "21px", letterSpacing: "-0.02em" }}>
Journey uncertainty
</h3>
<p style={{ margin: "0", color: "#665F5C", lineHeight: "1.55" }}>
Commuters often don't know the fastest or most reliable option, or that a service is disrupted, until they're at the stop.
</p>
</div>
<div className="card" style={{ padding: "28px" }}>
<p style={{ margin: "0", fontSize: "14px", fontWeight: "600", color: "#B83300" }}>
03
</p>
<h3 style={{ margin: "40px 0 10px", fontSize: "21px", letterSpacing: "-0.02em" }}>
Poor visibility
</h3>
<p style={{ margin: "0", color: "#665F5C", lineHeight: "1.55" }}>
Travel times, estimated fares and transfers between modes are difficult to compare.
</p>
</div>
<div style={{ padding: "28px", borderRadius: "24px", background: "#FF4A0A", color: "#FFFFFF", boxShadow: "0 20px 40px -20px rgba(255,74,10,.6)" }}>
<p style={{ margin: "0", fontSize: "14px", fontWeight: "600", color: "rgba(255,255,255,.8)" }}>
04
</p>
<h3 style={{ margin: "40px 0 10px", fontSize: "21px", letterSpacing: "-0.02em" }}>
An outdated experience
</h3>
<p style={{ margin: "0", color: "rgba(255,255,255,.88)", lineHeight: "1.55" }}>
Public transport still lacks modern planning tools designed around commuters.
</p>
</div>
</div>
</div>
</section>
{/* HOW IT WORKS: dark stage with floating card */}
<section id="how" style={{ padding: "32px 16px" }}>
<div className="stage" style={{ position: "relative", maxWidth: "1408px", margin: "0 auto", borderRadius: "32px", overflow: "hidden", background: "radial-gradient(90% 90% at 80% 20%, #3A2219 0%, #161414 60%)", color: "#FAF4EE", padding: "88px 64px", display: "flex", flexWrap: "wrap", gap: "56px", alignItems: "center" }}>
<div style={{ flex: "1 1 520px" }}>
<p style={{ margin: "0 0 14px", fontSize: "13px", fontWeight: "600", letterSpacing: "0.08em", color: "#FF7A45" }}>
HOW IT WORKS
</p>
<h2 style={{ fontSize: "clamp(32px, 3.4vw, 48px)", lineHeight: "1.08", letterSpacing: "-0.04em" }}>
Three simple steps to plan your trip
</h2>
<div style={{ marginTop: "40px", display: "grid", gap: "0" }}>
<div style={{ display: "flex", gap: "20px", padding: "22px 0", borderTop: "1px solid rgba(250,244,238,.14)" }}>
<span style={{ fontSize: "15px", fontWeight: "600", color: "#FF7A45", width: "28px" }}>
01
</span>
<div>
<h3 style={{ fontSize: "20px", letterSpacing: "-0.02em" }}>
Enter your destination
</h3>
<p style={{ margin: "6px 0 0", color: "rgba(250,244,238,.66)", lineHeight: "1.55" }}>
Type where you want to go and see every available route.
</p>
</div>
</div>
<div style={{ display: "flex", gap: "20px", padding: "22px 0", borderTop: "1px solid rgba(250,244,238,.14)" }}>
<span style={{ fontSize: "15px", fontWeight: "600", color: "#FF7A45", width: "28px" }}>
02
</span>
<div>
<h3 style={{ fontSize: "20px", letterSpacing: "-0.02em" }}>
Compare options and fares
</h3>
<p style={{ margin: "6px 0 0", color: "rgba(250,244,238,.66)", lineHeight: "1.55" }}>
Weigh travel times, routes and estimated fares across buses and trains.
</p>
</div>
</div>
<div style={{ display: "flex", gap: "20px", padding: "22px 0", borderTop: "1px solid rgba(250,244,238,.14)", borderBottom: "1px solid rgba(250,244,238,.14)" }}>
<span style={{ fontSize: "15px", fontWeight: "600", color: "#FF7A45", width: "28px" }}>
03
</span>
<div>
<h3 style={{ fontSize: "20px", letterSpacing: "-0.02em" }}>
Travel with confidence
</h3>
<p style={{ margin: "6px 0 0", color: "rgba(250,244,238,.66)", lineHeight: "1.55" }}>
Choose the best journey, follow it stop by stop and get disruption alerts along the way.
</p>
</div>
</div>
</div>
</div>
<div style={{ flex: "1 1 380px", display: "flex", justifyContent: "center", position: "relative", minHeight: "460px" }}>
<div className="phone" style={{ width: "min(250px, 62%)", position: "absolute", top: "0", right: "4%" }}>
<img src={screenHome} alt="" aria-hidden="true" />
</div>
<div className="card" style={{ position: "absolute", left: "0", bottom: "24px", width: "min(300px, 88%)", padding: "20px", color: "#161414", borderRadius: "20px" }}>
<span style={{ fontSize: "13px", color: "#665F5C" }}>
Metrorail · Northern Line · Fastest
</span>
<p className="j" style={{ margin: "10px 0 2px", fontSize: "22px", fontWeight: "600", letterSpacing: "-0.03em" }}>
Next stop: Cape Town
</p>
<p style={{ margin: "0", fontSize: "14px", color: "#B83300", fontWeight: "500" }}>
Departed 05:30 · 66 min trip
</p>
<div style={{ marginTop: "16px", height: "6px", borderRadius: "3px", background: "#E8DFD6" }}>
<div style={{ width: "62%", height: "6px", borderRadius: "3px", background: "#FF4A0A" }}>

</div>
</div>
</div>
</div>
</div>
</section>
{/* PRINCIPLES */}
<section style={{ padding: "96px 16px" }}>
<div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "48px" }}>
<div style={{ flex: "1 1 340px" }}>
<p style={{ margin: "0 0 14px", fontSize: "13px", fontWeight: "600", letterSpacing: "0.08em", color: "#B83300" }}>
OUR PRINCIPLES
</p>
<h2 style={{ fontSize: "clamp(30px, 3vw, 40px)", lineHeight: "1.12", letterSpacing: "-0.035em" }}>
How we build Commuttr
</h2>
<p style={{ margin: "16px 0 0", fontSize: "17px", lineHeight: "1.55", color: "#665F5C" }}>
Great mobility products aren't built by adding features. They're built by deeply understanding the people who use them.
</p>
</div>
<div style={{ flex: "1.6 1 560px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: "40px 32px" }}>
<div style={{ borderTop: "2px solid #161414", paddingTop: "20px" }}>
<h3 style={{ fontSize: "19px", letterSpacing: "-0.02em" }}>
Purpose before features
</h3>
<p style={{ margin: "8px 0 0", color: "#665F5C", lineHeight: "1.55" }}>
We solve meaningful commuter problems, not build features for their own sake.
</p>
</div>
<div style={{ borderTop: "2px solid #161414", paddingTop: "20px" }}>
<h3 style={{ fontSize: "19px", letterSpacing: "-0.02em" }}>
Research-led decisions
</h3>
<p style={{ margin: "8px 0 0", color: "#665F5C", lineHeight: "1.55" }}>
Every decision is informed by research, validation and real commuter insight.
</p>
</div>
<div style={{ borderTop: "2px solid #161414", paddingTop: "20px" }}>
<h3 style={{ fontSize: "19px", letterSpacing: "-0.02em" }}>
Focus before scale
</h3>
<p style={{ margin: "8px 0 0", color: "#665F5C", lineHeight: "1.55" }}>
One exceptional product first, before a broader mobility ecosystem.
</p>
</div>
<div style={{ borderTop: "2px solid #161414", paddingTop: "20px" }}>
<h3 style={{ fontSize: "19px", letterSpacing: "-0.02em" }}>
Built through collaboration
</h3>
<p style={{ margin: "8px 0 0", color: "#665F5C", lineHeight: "1.55" }}>
Alongside commuters, transport operators and strategic partners.
</p>
</div>
</div>
</div>
</section>
{/* DISRUPTIONS + API */}
<section id="disruptions" style={{ background: "#F4EDE5", padding: "96px 16px" }}>
<div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "48px", alignItems: "center" }}>
<div style={{ flex: "1 1 420px" }}>
<p style={{ margin: "0 0 14px", fontSize: "13px", fontWeight: "600", letterSpacing: "0.08em", color: "#B83300" }}>
LIVE DISRUPTIONS
</p>
<h2 style={{ fontSize: "clamp(30px, 3vw, 44px)", lineHeight: "1.1", letterSpacing: "-0.035em" }}>
Know what's changed before you get to the stop
</h2>
<p style={{ margin: "16px 0 0", fontSize: "17px", lineHeight: "1.55", color: "#665F5C" }}>
Commuttr reports delays, cancellations, road closures and special services across Metrorail, MyCiTi and Golden Arrow, right on the journeys you plan. It reports taxi issues too, so you know what's happening on the road.
</p>
<div style={{ marginTop: "36px", display: "grid", gap: "0" }}>
<div style={{ padding: "18px 0", borderTop: "1px solid #E8DFD6" }}>
<h3 style={{ fontSize: "18px", letterSpacing: "-0.02em" }}>
On every route you compare
</h3>
<p style={{ margin: "6px 0 0", color: "#665F5C", lineHeight: "1.55" }}>
Alerts appear on the routes they affect, so you can pick the one that's running.
</p>
</div>
<div style={{ padding: "18px 0", borderTop: "1px solid #E8DFD6", borderBottom: "1px solid #E8DFD6" }}>
<h3 style={{ fontSize: "18px", letterSpacing: "-0.02em" }}>
Near you, at a glance
</h3>
<p style={{ margin: "6px 0 0", color: "#665F5C", lineHeight: "1.55" }}>
See every disruption around you from the home screen before you head out.
</p>
</div>
</div>
</div>
<div className="panel" style={{ flex: "1 1 520px", position: "relative", borderRadius: "28px", background: "#161414", color: "#FAF4EE", padding: "40px", overflow: "hidden", boxShadow: "0 40px 80px -40px rgba(22,20,20,.6)" }}>
<p style={{ margin: "0 0 14px", fontSize: "13px", fontWeight: "600", letterSpacing: "0.08em", color: "#FF7A45" }}>
FOR BUSINESSES
</p>
<h3 style={{ fontSize: "30px", lineHeight: "1.15", letterSpacing: "-0.03em" }}>
Plug live disruptions into your own products
</h3>
<p style={{ margin: "14px 0 0", fontSize: "16px", lineHeight: "1.6", color: "rgba(250,244,238,.7)" }}>
Use the Commuttr API to bring disruption data into your apps, staff tools and student portals, so your people know what's affecting their commute.
</p>
<ul style={{ margin: "24px 0 0", padding: "0", listStyle: "none", display: "grid", gap: "10px", fontSize: "15px", color: "rgba(250,244,238,.86)" }}>
<li style={{ display: "flex", gap: "10px" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF4A0A" strokeWidth="2.4" strokeLinecap="round">
<path d="M5 12l5 5 9-10">

</path>
</svg>
Disruptions across operators, in one feed
</li>
<li style={{ display: "flex", gap: "10px" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF4A0A" strokeWidth="2.4" strokeLinecap="round">
<path d="M5 12l5 5 9-10">

</path>
</svg>
Built for staff, student and customer apps
</li>
<li style={{ display: "flex", gap: "10px" }}>
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF4A0A" strokeWidth="2.4" strokeLinecap="round">
<path d="M5 12l5 5 9-10">

</path>
</svg>
Support from the Commuttr team
</li>
</ul>
<div style={{ marginTop: "28px", padding: "18px 20px", borderRadius: "16px", background: "#0E0D0D", boxShadow: "inset 0 0 0 1px rgba(250,244,238,.08)", fontFamily: "ui-monospace, 'SF Mono', Menlo, monospace", fontSize: "13px", lineHeight: "1.7", color: "rgba(250,244,238,.8)" }}>
<span style={{ color: "#FF7A45" }}>
operator
</span>
: "Metrorail"
<br />
<span style={{ color: "#FF7A45" }}>
line
</span>
: "Northern Line"
<br />
<span style={{ color: "#FF7A45" }}>
type
</span>
: "Special service"
<br />
<span style={{ color: "#FF7A45" }}>
summary
</span>
: "Event trains for the Festive Lights switch-on"{" "}
</div>
<a href="/api" style={{ display: "inline-block", marginTop: "28px", padding: "13px 20px", borderRadius: "999px", background: "#FF4A0A", color: "#FFFFFF", fontSize: "14px", fontWeight: "500" }}>
See API packages →
</a>
</div>
</div>
</section>
{/* PARTNERS */}
<section id="partners" style={{ padding: "96px 16px" }}>
<div style={{ maxWidth: "1240px", margin: "0 auto", textAlign: "center" }}>
<p style={{ margin: "0 0 14px", fontSize: "13px", fontWeight: "600", letterSpacing: "0.08em", color: "#B83300" }}>
MOBILITY AND ECOSYSTEM PARTNERS
</p>
<h2 style={{ maxWidth: "820px", margin: "0 auto", fontSize: "clamp(30px, 3vw, 40px)", lineHeight: "1.12", letterSpacing: "-0.035em" }}>
Every great journey begins with knowing the best way to travel
</h2>
</div>
<div style={{ maxWidth: "1240px", margin: "48px auto 0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))", gap: "16px" }}>
<div className="card" style={{ padding: "28px" }}>
<h3 style={{ fontSize: "20px", letterSpacing: "-0.02em" }}>
Transport operators
</h3>
<p style={{ margin: "8px 0 0", color: "#665F5C", lineHeight: "1.55" }}>
Helping improve commuter access to transport information.
</p>
</div>
<div className="card" style={{ padding: "28px" }}>
<h3 style={{ fontSize: "20px", letterSpacing: "-0.02em" }}>
Government and strategic partners
</h3>
<p style={{ margin: "8px 0 0", color: "#665F5C", lineHeight: "1.55" }}>
Supporting innovation in connected public mobility.
</p>
</div>
<div className="card" style={{ padding: "28px" }}>
<h3 style={{ fontSize: "20px", letterSpacing: "-0.02em" }}>
Businesses and institutions
</h3>
<p style={{ margin: "8px 0 0", color: "#665F5C", lineHeight: "1.55" }}>
Exploring smarter mobility for employees and students.
</p>
</div>
</div>
<div style={{ textAlign: "center", marginTop: "32px" }}>
<a href="mailto:hello@commuttr.co.za" style={{ display: "inline-block", padding: "13px 20px", borderRadius: "999px", background: "#161414", color: "#FFFFFF", fontSize: "14px", fontWeight: "500" }}>
Start a conversation →
</a>
</div>
</section>
{/* FAQ */}
<section id="faq" style={{ padding: "0 16px 96px" }}>
<div style={{ maxWidth: "1240px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "48px" }}>
<div style={{ flex: "1 1 340px" }}>
<h2 style={{ fontSize: "clamp(30px, 3vw, 40px)", lineHeight: "1.12", letterSpacing: "-0.035em" }}>
Questions, answered
</h2>
<p style={{ margin: "16px 0 0", fontSize: "17px", lineHeight: "1.55", color: "#665F5C" }}>
Still curious? Write to us at{" "}
<a href="mailto:hello@commuttr.co.za" style={{ color: "#B83300" }}>
hello@commuttr.co.za
</a>
.
</p>
</div>
<div style={{ flex: "1.6 1 560px" }}>
<details open style={{ borderTop: "1px solid #E8DFD6", padding: "22px 0" }}>
<summary style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "18px", fontWeight: "500" }}>
What is Commuttr building today?
<span className="plus" style={{ color: "#FF4A0A", fontSize: "24px", lineHeight: "1" }}>
+
</span>
</summary>
<p style={{ margin: "12px 0 0", color: "#665F5C", lineHeight: "1.6" }}>
An intelligent journey planning platform for South African commuters. We help people discover routes, compare transport options, estimate costs and navigate public transport with confidence.
</p>
</details>
<details style={{ borderTop: "1px solid #E8DFD6", padding: "22px 0" }}>
<summary style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "18px", fontWeight: "500" }}>
Which transport options are supported?
<span className="plus" style={{ color: "#FF4A0A", fontSize: "24px", lineHeight: "1" }}>
+
</span>
</summary>
<p style={{ margin: "12px 0 0", color: "#665F5C", lineHeight: "1.6" }}>
Metrorail trains and bus networks like MyCiTi and Golden Arrow, in one place. Taxi routes aren't in the planner yet, but Commuttr does report taxi issues.
</p>
</details>
<details style={{ borderTop: "1px solid #E8DFD6", padding: "22px 0" }}>
<summary style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "18px", fontWeight: "500" }}>
Does Commuttr report disruptions?
<span className="plus" style={{ color: "#FF4A0A", fontSize: "24px", lineHeight: "1" }}>
+
</span>
</summary>
<p style={{ margin: "12px 0 0", color: "#665F5C", lineHeight: "1.6" }}>
Yes. Commuttr reports delays, closures and service changes on the routes you plan and near you. Businesses can plug into the same disruption data through our API.
</p>
</details>
<details style={{ borderTop: "1px solid #E8DFD6", padding: "22px 0" }}>
<summary style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "18px", fontWeight: "500" }}>
What is Commuttr's long-term vision?
<span className="plus" style={{ color: "#FF4A0A", fontSize: "24px", lineHeight: "1" }}>
+
</span>
</summary>
<p style={{ margin: "12px 0 0", color: "#665F5C", lineHeight: "1.6" }}>
Starting with intelligent journey planning, building toward a more connected digital mobility experience for South Africa.
</p>
</details>
<details style={{ borderTop: "1px solid #E8DFD6", borderBottom: "1px solid #E8DFD6", padding: "22px 0" }}>
<summary style={{ display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "18px", fontWeight: "500" }}>
How can I try Commuttr?
<span className="plus" style={{ color: "#FF4A0A", fontSize: "24px", lineHeight: "1" }}>
+
</span>
</summary>
<p style={{ margin: "12px 0 0", color: "#665F5C", lineHeight: "1.6" }}>
Commuttr is live now. Tap Try Commuttr and start planning your next trip, no sign-up needed.
</p>
</details>
</div>
</div>
</section>
{/* FINAL CTA: dark stage */}
<section id="try" style={{ padding: "0 16px 16px" }}>
<div className="cta" style={{ position: "relative", maxWidth: "1408px", margin: "0 auto", borderRadius: "32px", overflow: "hidden", background: "radial-gradient(100% 120% at 50% 100%, #4A2414 0%, #161414 60%)", color: "#FAF4EE", padding: "120px 24px", textAlign: "center" }}>
<img src={wordmarkLight} alt="Commuttr" style={{ height: "40px", width: "auto" }} />
<h2 style={{ marginTop: "32px", fontSize: "clamp(32px, 3.6vw, 52px)", lineHeight: "1.06", letterSpacing: "-0.04em" }}>
Try Commuttr today
</h2>
<p style={{ maxWidth: "560px", margin: "16px auto 0", fontSize: "17px", lineHeight: "1.55", color: "rgba(250,244,238,.72)" }}>
No waitlist, no sign-up. Plan smarter journeys and see live disruptions across South African public transport, right now.
</p>
<div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px", marginTop: "36px" }}>
<a href={APP_LINKS.web} style={{ padding: "15px 22px", borderRadius: "999px", background: "#FF4A0A", color: "#FFFFFF", fontSize: "15px", fontWeight: "500" }}>
Try Commuttr →
</a>
{" "}
<a href="/api" style={{ padding: "15px 22px", borderRadius: "999px", boxShadow: "inset 0 0 0 1px rgba(250,244,238,.3)", fontSize: "15px", fontWeight: "500" }}>
Disruptions API for business
</a>
</div>
</div>
</section>
{/* FOOTER */}
<footer style={{ padding: "72px 16px 24px", background: "radial-gradient(160% 100% at 50% 100%, rgba(255,74,10,.22) 0%, rgba(255,140,90,.12) 35%, rgba(250,244,238,0) 75%), #FAF4EE" }}>
<div style={{ maxWidth: "1376px", margin: "0 auto" }}>
<div style={{ display: "flex", flexWrap: "wrap", gap: "48px" }}>
<div style={{ flex: "3 1 600px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(180px, 100%), 1fr))", gap: "40px" }}>
<div style={{ display: "grid", gap: "12px", alignContent: "start", fontSize: "14px", color: "#665F5C" }}>
<p style={{ margin: "0 0 6px", paddingBottom: "12px", borderBottom: "1px solid #E8DFD6", fontSize: "15px", fontWeight: "600", color: "#161414" }}>
Product
</p>
<a href="#product">
Journey planning
</a>
<a href="#product">
Fare estimation
</a>
<a href="#app">
Live tracking
</a>
<a href="#app">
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
<a href="/partner">
Partner with us
</a>
<a href="mailto:hello@commuttr.co.za">
Contact
</a>
<a href="/privacy">
Privacy policy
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
© {YEAR} Commuttr. All rights reserved.
</span>
</div>
</div>
</footer>
</div>
</div>
  )
}
