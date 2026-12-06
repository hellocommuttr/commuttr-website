// Ported from the Commuttr website redesign (design canvas). Styles live in the matching .css file.
import * as React from "react"
import wordmarkDark from "@/assets/redesign/wordmark-dark.png"
import "./DocsPage.css"
import { BuyButton } from "./BuyKey"

// Evaluated when the page loads, so the footer always shows the current year.
const YEAR = new Date().getFullYear()

export function DocsPage() {
  const [menuOpen, setMenuOpen] = React.useState(false)
  const menuExpanded = menuOpen ? "true" : "false"
  const openMenu = () => setMenuOpen(true)
  const closeMenu = () => setMenuOpen(false)

  return (
<div className="cm-docs">
<div style={{ fontFamily: "Lexend, -apple-system, system-ui, sans-serif", fontWeight: "400", color: "#161414", background: "#FAF4EE", width: "100%", WebkitFontSmoothing: "antialiased" }}>
{/* NAV */}
<header style={{ position: "sticky", top: "0", zIndex: "10", padding: "16px" }}>
<nav aria-label="Main" style={{ maxWidth: "1408px", margin: "0 auto", minHeight: "72px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", padding: "0 12px 0 24px", borderRadius: "36px", background: "rgba(250,244,238,.82)", backdropFilter: "saturate(180%) blur(20px)", WebkitBackdropFilter: "saturate(180%) blur(20px)", boxShadow: "0 0 0 1px rgba(22,20,20,.06)" }}>
<a href="/" style={{ display: "flex", alignItems: "center", gap: "12px" }}>
<img src={wordmarkDark} alt="Commuttr home" style={{ height: "26px", width: "auto", display: "block" }} />
<span style={{ padding: "4px 10px", borderRadius: "8px", background: "#E8DFD6", fontSize: "12px", fontWeight: "500", color: "#4A4441" }}>
Docs
</span>
</a>
<div className="nav-links" style={{ display: "flex", gap: "28px", fontSize: "14px", fontWeight: "500", color: "#665F5C" }}>
<a href="/api">
Pricing
</a>
<a href="#sources">
Sources
</a>
<a href="#webhooks">
Webhooks
</a>
<a href="#endpoints">
Endpoints
</a>
<a href="#errors">
Errors
</a>
</div>
<div className="nav-cta" style={{ display: "flex", alignItems: "center", gap: "4px" }}>
<a href="/" style={{ padding: "12px 16px", fontSize: "14px", fontWeight: "500", color: "#665F5C" }}>
Commuttr home
</a>
{" "}
<BuyButton plan="developer" fallbackHref="mailto:hello@commuttr.co.za?subject=Commuttr%20API%3A%20Developer%20key" style={{ padding: "13px 18px", borderRadius: "999px", background: "#FF4A0A", color: "#FFFFFF", fontSize: "14px", fontWeight: "500" }}>
Get a free key →
</BuyButton>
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
<a href="#intro" onClick={closeMenu} className="j mob">
Introduction
</a>
{" "}
<a href="#sources" onClick={closeMenu} className="j mob">
Sources
</a>
{" "}
<a href="#credits" onClick={closeMenu} className="j mob">
Credits
</a>
{" "}
<a href="#webhooks" onClick={closeMenu} className="j mob">
Webhooks
</a>
{" "}
<a href="#endpoints" onClick={closeMenu} className="j mob">
Endpoints
</a>
{" "}
<a href="/api" className="j mob">
Pricing
</a>
{" "}
<a href="/" className="j mob">
Commuttr home
</a>
</nav>
<BuyButton plan="developer" fallbackHref="mailto:hello@commuttr.co.za?subject=Commuttr%20API%3A%20Developer%20key" style={{ margin: "auto 8px 8px", padding: "18px", borderRadius: "999px", background: "#FF4A0A", color: "#FFFFFF", textAlign: "center", fontSize: "16px", fontWeight: "500" }}>
Get a free key →
</BuyButton>
</div>
</>
)}
{/* HEADER */}
<section style={{ padding: "0 16px" }}>
<div className="stage" style={{ maxWidth: "1408px", margin: "0 auto", borderRadius: "32px", background: "radial-gradient(90% 120% at 85% 0%, #3A2219 0%, #161414 60%)", color: "#FAF4EE", padding: "72px 56px" }}>
<p style={{ margin: "0 0 14px", fontSize: "13px", fontWeight: "500", letterSpacing: "0.08em", color: "#FF7A45" }}>
API REFERENCE · V1 PREVIEW
</p>
<h1 style={{ maxWidth: "760px", fontSize: "clamp(36px, 4vw, 56px)", lineHeight: "1.06", letterSpacing: "-0.045em" }}>
Build with live commute disruptions
</h1>
<p style={{ maxWidth: "620px", margin: "20px 0 0", fontSize: "17px", lineHeight: "1.6", color: "rgba(250,244,238,.72)" }}>
Operator releases and rider reports for Metrorail, MyCiTi and Golden Arrow, merged into one structured feed and delivered by webhook or REST. Start free with 50 credits a day.
</p>
<div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "32px" }}>
<a href="#first-call" style={{ padding: "14px 20px", borderRadius: "999px", background: "#FF4A0A", color: "#FFFFFF", fontSize: "15px", fontWeight: "500" }}>
Make your first call →
</a>
{" "}
<a href="/api#pricing" style={{ padding: "14px 20px", borderRadius: "999px", background: "#FAF4EE", color: "#161414", fontSize: "15px", fontWeight: "500" }}>
See pricing
</a>
</div>
</div>
</section>
{/* DOCS BODY */}
<div style={{ maxWidth: "1240px", margin: "0 auto", padding: "56px 16px 32px", display: "flex", flexWrap: "wrap", gap: "56px", alignItems: "flex-start" }}>
<nav className="side" aria-label="Docs">
<p className="side-h">
Getting started
</p>
<a href="#intro" className="">
Introduction
</a>
<a href="#auth" className="">
Authentication
</a>
<a href="#first-call" className="">
Your first call
</a>
<p className="side-h">
Core concepts
</p>
<a href="#sources" className="">
Where disruptions come from
</a>
<a href="#lifecycle" className="">
Incidents and statuses
</a>
<a href="#credits" className="">
Credits and rate limits
</a>
<a href="#plans" className="">
Plans
</a>
<p className="side-h">
Webhooks
</p>
<a href="#webhooks" className="">
Setting up webhooks
</a>
<a href="#events" className="">
Event types
</a>
<a href="#delivery" className="">
Delivery and retries
</a>
<p className="side-h">
Endpoints
</p>
<a href="#ep-status" className="mono">
GET /status
</a>
<a href="#ep-routes" className="mono">
GET /routes/search
</a>
<a href="#ep-disruptions" className="mono">
GET /disruptions
</a>
<a href="#ep-scheduled" className="mono">
GET /disruptions/scheduled
</a>
<a href="#ep-nearby" className="mono">
GET /disruptions/nearby
</a>
<a href="#ep-impact" className="mono">
GET /commute-impact
</a>
<a href="#ep-sites" className="mono">
POST /sites
</a>
<a href="#ep-webhooks" className="mono">
POST /webhooks
</a>
<a href="#ep-usage" className="mono">
GET /usage
</a>
<p className="side-h">
Help
</p>
<a href="#errors" className="">
Errors
</a>
<a href="#support" className="">
Support
</a>
</nav>
<main className="content">
<section id="intro" className="doc">
<p className="eyebrow">
INTRODUCTION
</p>
<h2>
Commuttr Disruptions API
</h2>
<p>
The Commuttr API gives you one structured feed of public transport disruptions in South Africa, covering Metrorail, MyCiTi and Golden Arrow. We combine two sources. Operator releases are the official media statements, service notices and planned-works announcements, which we turn into clean, route-matched data. Rider reports come from Commuttr users on the ground, often before anything official is published.
</p>
<p>
Most integrations register the routes their people use and let us push alerts by webhook. You can also poll the REST endpoints, for example from behind a strict firewall.
</p>
<div className="note">
<strong>
v1 preview.
</strong>
{" "}This API is in early access. Endpoints and fields may change before general release. We will email key holders before any breaking change.
</div>
<div className="tbl">
<table>
<thead>
<tr>
<th>

</th>
<th>

</th>
</tr>
</thead>
<tbody>
<tr>
<td>
Base URL
</td>
<td>
<code className="mono">
https://api.commuttr.co.za/v1
</code>
</td>
</tr>
<tr>
<td>
Format
</td>
<td>
JSON over HTTPS
</td>
</tr>
<tr>
<td>
Times
</td>
<td>
ISO 8601 in South African Standard Time (+02:00)
</td>
</tr>
<tr>
<td>
Credit reset
</td>
<td>
Daily at 00:00 SAST
</td>
</tr>
</tbody>
</table>
</div>
</section>
<section id="auth" className="doc">
<p className="eyebrow">
AUTHENTICATION
</p>
<h2>
Authenticate every request
</h2>
<p>
Send your API key in the{" "}
<code className="mono">
Authorization
</code>
{" "}header as a bearer token. Keys start with{" "}
<code className="mono">
ck_live_
</code>
{" "}or{" "}
<code className="mono">
ck_test_
</code>
. Test keys return sample data and use 0 credits.{" "}
<a href="/api#pricing">
Get a free key
</a>
{" "}in a minute, no card needed.
</p>
<div className="code">
<div className="code-label">
Header
</div>
<pre className="mono">{"Authorization: Bearer ck_live_\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"}</pre>
</div>
<p>
Keep keys on your server. Never ship them in a mobile app or a web page. If a key leaks, email us and we will revoke it and issue a new one.
</p>
</section>
<section id="first-call" className="doc">
<p className="eyebrow">
YOUR FIRST CALL
</p>
<h2>
Check the network in one request
</h2>
<p>
<code className="mono">
GET /status
</code>
{" "}returns a summary of every operator we cover. Add{" "}
<code className="mono">
?test=true
</code>
{" "}while you build so it costs nothing.
</p>
<div className="code">
<div className="code-label">
cURL
</div>
<pre className="mono">{"curl https://api.commuttr.co.za/v1/status?test=true \\\n  -H \"Authorization: Bearer $COMMUTTR_KEY\""}</pre>
</div>
<div className="code">
<div className="code-label">
Response 200
</div>
<pre className="mono">{"{\n  \"operators\": [\n    { \"operator\": \"Metrorail\", \"status\": \"disrupted\", \"active_incidents\": 2 },\n    { \"operator\": \"MyCiTi\", \"status\": \"normal\", \"active_incidents\": 0 },\n    { \"operator\": \"Golden Arrow\", \"status\": \"minor_delays\", \"active_incidents\": 1 }\n  ],\n  \"updated_at\": \"2026-12-05T06:14:00+02:00\"\n}"}</pre>
</div>
</section>
<section id="sources" className="doc">
<p className="eyebrow">
SOURCES
</p>
<h2>
Where disruptions come from
</h2>
<p>
Every incident in the feed comes from one or both of these sources, and the payload always tells you which.
</p>
<div className="tbl">
<table>
<thead>
<tr>
<th>
Source
</th>
<th>
What it covers
</th>
<th>
How we process it
</th>
</tr>
</thead>
<tbody>
<tr>
<td>
<strong>
Operator releases
</strong>
</td>
<td>
Media releases, service notices, social posts and planned-works announcements from Metrorail, MyCiTi and Golden Arrow
</td>
<td>
Collected as they are published, matched to routes and stops, given a severity, and published as structured data
</td>
</tr>
<tr>
<td>
<strong>
Rider reports
</strong>
</td>
<td>
Delays, cancellations, safety issues and overcrowding reported by Commuttr riders
</td>
<td>
Grouped by route, place and time. Several independent reports are needed before we mark it as corroborated
</td>
</tr>
</tbody>
</table>
</div>
<p>
Filter by source with{" "}
<code className="mono">
sources
</code>
:{" "}
<code className="mono">
operator
</code>
,{" "}
<code className="mono">
riders
</code>
{" "}or both, which is the default. Teams that only act on official information can set{" "}
<code className="mono">
sources=operator
</code>
. Rider reports are often the earliest warning, so most teams keep both.
</p>
</section>
<section id="lifecycle" className="doc">
<p className="eyebrow">
INCIDENTS AND STATUSES
</p>
<h2>
One incident, however many sources
</h2>
<p>
When riders report a problem and the operator later publishes a notice about it, you don't get two alerts. We merge everything about the same problem into one{" "}
<strong>
incident
</strong>
{" "}and update it as it develops.
</p>
<div className="tbl">
<table>
<thead>
<tr>
<th>
Status
</th>
<th>
What it means
</th>
<th>
Comes from
</th>
</tr>
</thead>
<tbody>
<tr>
<td>
<code className="mono">
scheduled
</code>
</td>
<td>
Planned works or service changes announced in advance
</td>
<td>
Operator release
</td>
</tr>
<tr>
<td>
<code className="mono">
reported
</code>
</td>
<td>
First rider reports on a route. The fastest signal, but the least certain
</td>
<td>
1 or 2 riders
</td>
</tr>
<tr>
<td>
<code className="mono">
corroborated
</code>
</td>
<td>
Several independent riders agree on the same problem
</td>
<td>
3+ riders, matching place and time
</td>
</tr>
<tr>
<td>
<code className="mono">
confirmed
</code>
</td>
<td>
Officially confirmed
</td>
<td>
Operator release, or verified by Commuttr
</td>
</tr>
<tr>
<td>
<code className="mono">
resolved
</code>
</td>
<td>
Service is back to normal
</td>
<td>
Operator, riders or time-out
</td>
</tr>
</tbody>
</table>
</div>
<p>
An operator release that arrives before any rider reports starts straight at{" "}
<code className="mono">
confirmed
</code>
, or at{" "}
<code className="mono">
scheduled
</code>
{" "}for planned works. Use{" "}
<code className="mono">
min_status
</code>
{" "}to choose how early you hear about an incident.
</p>
<div className="note">
<strong>
You pay once per incident.
</strong>
{" "}The first alert for an incident costs 1 credit. Later rider reports, the operator release, status changes and the all-clear for that incident are free.
</div>
</section>
<section id="credits" className="doc">
<p className="eyebrow">
CREDITS AND RATE LIMITS
</p>
<h2>
Credits reset every day
</h2>
<p>
Developer, Professional and Business plans get a number of credits a day. They reset at 00:00 SAST, and unused credits do not roll over. Enterprise is priced by site and has a fair-use allowance instead of a fixed cap.
</p>
<div className="tbl">
<table>
<thead>
<tr>
<th>
Request
</th>
<th>
Credits
</th>
</tr>
</thead>
<tbody>
<tr>
<td>
Webhook alert, first event for an incident
</td>
<td>
1
</td>
</tr>
<tr>
<td>
<code className="mono">
GET /status
</code>
,{" "}
<code className="mono">
/routes/search
</code>
,{" "}
<code className="mono">
/disruptions
</code>
,{" "}
<code className="mono">
/disruptions/scheduled
</code>
</td>
<td>
1
</td>
</tr>
<tr>
<td>
<code className="mono">
GET /usage
</code>
</td>
<td>
0
</td>
</tr>
<tr>
<td>
<code className="mono">
GET /disruptions/nearby
</code>
,{" "}
<code className="mono">
/commute-impact
</code>
</td>
<td>
5
</td>
</tr>
<tr>
<td>
Follow-up events on an incident, webhook retries, 304 Not Modified, test mode
</td>
<td>
0
</td>
</tr>
</tbody>
</table>
</div>
<p>
Every response tells you where you stand:
</p>
<div className="tbl">
<table>
<thead>
<tr>
<th>
Header
</th>
<th>
Meaning
</th>
</tr>
</thead>
<tbody>
<tr>
<td>
<code className="mono">
x-ratelimit-limit
</code>
</td>
<td>
Credits in your daily allowance
</td>
</tr>
<tr>
<td>
<code className="mono">
x-ratelimit-remaining
</code>
</td>
<td>
Credits left today
</td>
</tr>
<tr>
<td>
<code className="mono">
x-ratelimit-used
</code>
</td>
<td>
Credits used today
</td>
</tr>
<tr>
<td>
<code className="mono">
x-ratelimit-reset
</code>
</td>
<td>
Seconds until the next reset
</td>
</tr>
</tbody>
</table>
</div>
<p>
When you run out, metered requests return{" "}
<code className="mono">
429 Too Many Requests
</code>
. Webhooks for incidents you were already billed for keep arriving. Send{" "}
<code className="mono">
If-None-Match
</code>
{" "}with the{" "}
<code className="mono">
ETag
</code>
{" "}from your last response, and if nothing has changed you get{" "}
<code className="mono">
304 Not Modified
</code>
{" "}at no cost.
</p>
</section>
<section id="plans" className="doc">
<p className="eyebrow">
PLANS
</p>
<h2>
Plans at a glance
</h2>
<div className="tbl">
<table>
<thead>
<tr>
<th>
Plan
</th>
<th>
Daily credits
</th>
<th>
Routes
</th>
<th>
Use
</th>
<th>
Price
</th>
</tr>
</thead>
<tbody>
<tr>
<td>
Developer
</td>
<td>
50
</td>
<td>
1
</td>
<td>
Personal, testing
</td>
<td>
Free
</td>
</tr>
<tr>
<td>
Professional
</td>
<td>
200
</td>
<td>
3
</td>
<td>
Internal
</td>
<td>
R249 /month
</td>
</tr>
<tr>
<td>
Business
</td>
<td>
1,000
</td>
<td>
10, with 10 sites and 100 workers
</td>
<td>
Internal
</td>
<td>
R2,499 /month
</td>
</tr>
<tr>
<td>
Enterprise
</td>
<td>
Fair use
</td>
<td>
Unlimited, priced by site
</td>
<td>
Internal, customer-facing on approval
</td>
<td>
R9,999 /month platform fee, including 10 sites
</td>
</tr>
</tbody>
</table>
</div>
<p>
Enterprise is one contract for your whole company. Instead of a daily credit cap, you pay a platform fee plus a monthly fee for each site you cover. A site is one workplace address and a 2 km radius, and every 500 staff counts as one site.
</p>
<div className="tbl">
<table>
<thead>
<tr>
<th>
Enterprise sites
</th>
<th>
Price per site
</th>
</tr>
</thead>
<tbody>
<tr>
<td>
First 10
</td>
<td>
Included
</td>
</tr>
<tr>
<td>
11 to 100
</td>
<td>
R400 /month
</td>
</tr>
<tr>
<td>
101 to 500
</td>
<td>
R250 /month
</td>
</tr>
<tr>
<td>
501 and up
</td>
<td>
R150 /month
</td>
</tr>
</tbody>
</table>
</div>
<p>
Enterprise keys still return the{" "}
<code className="mono">
x-ratelimit-*
</code>
{" "}headers, with a fair-use allowance set to fit your footprint. No VAT is added. Annual contracts paid upfront save 10%.{" "}
<a href="/api#pricing" className="link">
Compare plans →
</a>
</p>
</section>
<section id="webhooks" className="doc">
<p className="eyebrow">
WEBHOOKS
</p>
<h2>
Get alerts pushed to you
</h2>
<p>
Register an HTTPS URL and the routes you care about with{" "}
<code className="mono">
POST /webhooks
</code>
. We sign every delivery with an{" "}
<code className="mono">
x-commuttr-signature
</code>
{" "}header: the hex HMAC-SHA256 of the raw body, keyed with your webhook secret (the whole{" "}
<code className="mono">
whsec_
</code>
{" "}string). Check it before you trust the payload. Each delivery also carries{" "}
<code className="mono">
x-commuttr-event
</code>
,{" "}
<code className="mono">
x-commuttr-event-id
</code>
{" "}and{" "}
<code className="mono">
x-commuttr-timestamp
</code>
. To see one arrive, call{" "}
<code className="mono">
POST /webhooks/{"{webhook_id}"}/test
</code>
{" "}for a signed sample event at no cost.
</p>
<div className="code">
<div className="code-label">
Check the signature (Node.js)
</div>
<pre className="mono">{"const crypto = require(\"crypto\")\n\nfunction isFromCommuttr(rawBody, signature, secret) {\n  const expected = crypto.createHmac(\"sha256\", secret).update(rawBody).digest(\"hex\")\n  return signature.length === expected.length &&\n    crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature))\n}"}</pre>
</div>
<div className="code">
<div className="code-label">
Register a webhook
</div>
<pre className="mono">{"curl -X POST https://api.commuttr.co.za/v1/webhooks \\\n  -H \"Authorization: Bearer $COMMUTTR_KEY\" \\\n  -H \"Content-Type: application/json\" \\\n  -d '{\n    \"url\": \"https://hr.example.co.za/hooks/commuttr\",\n    \"route_ids\": [\"rt_metrorail_northern\"],\n    \"sources\": [\"operator\", \"riders\"],\n    \"min_status\": \"corroborated\",\n    \"min_severity\": \"major_delay\"\n  }'"}</pre>
</div>
</section>
<section id="events" className="doc">
<p className="eyebrow">
EVENT TYPES
</p>
<h2>
What we send
</h2>
<div className="tbl">
<table>
<thead>
<tr>
<th>
Event
</th>
<th>
Sent when
</th>
<th>
Credits
</th>
</tr>
</thead>
<tbody>
<tr>
<td>
<code className="mono">
disruption.scheduled
</code>
</td>
<td>
An operator announces planned works on one of your routes
</td>
<td>
1
</td>
</tr>
<tr>
<td>
<code className="mono">
disruption.reported
</code>
</td>
<td>
Riders first report a problem on one of your routes
</td>
<td>
1 if first for the incident
</td>
</tr>
<tr>
<td>
<code className="mono">
disruption.corroborated
</code>
</td>
<td>
More riders confirm the same problem
</td>
<td>
1 if first, otherwise 0
</td>
</tr>
<tr>
<td>
<code className="mono">
disruption.confirmed
</code>
</td>
<td>
An operator release confirms it, or Commuttr verifies it
</td>
<td>
1 if first, otherwise 0
</td>
</tr>
<tr>
<td>
<code className="mono">
disruption.updated
</code>
</td>
<td>
Severity, summary or affected stops change
</td>
<td>
0
</td>
</tr>
<tr>
<td>
<code className="mono">
disruption.resolved
</code>
</td>
<td>
Service returns to normal
</td>
<td>
0
</td>
</tr>
</tbody>
</table>
</div>
<p>
You only receive events that match your{" "}
<code className="mono">
sources
</code>
,{" "}
<code className="mono">
min_status
</code>
{" "}and{" "}
<code className="mono">
min_severity
</code>
. An incident that never reaches your threshold costs nothing. The example below is a follow-up: riders reported first, then Metrorail published a notice.
</p>
<div className="code">
<div className="code-label">
Payload
</div>
<pre className="mono">{"{\n  \"event\": \"disruption.confirmed\",\n  \"incident_id\": \"inc_8F2K41\",\n  \"status\": \"confirmed\",\n  \"sources\": {\n    \"rider_reports\": 14,\n    \"operator_release\": {\n      \"publisher\": \"Metrorail Western Cape\",\n      \"type\": \"service_notice\",\n      \"published_at\": \"2026-12-05T06:20:00+02:00\"\n    }\n  },\n  \"severity\": \"major_delay\",\n  \"operator\": \"Metrorail\",\n  \"route_id\": \"rt_metrorail_northern\",\n  \"route\": \"Northern Line\",\n  \"summary\": \"Trains held at Bellville, about 40 min delays\",\n  \"affected_stops\": [\"Bellville\", \"Parow\", \"Cape Town\"],\n  \"affected_workers\": 23,\n  \"first_reported_at\": \"2026-12-05T06:02:00+02:00\",\n  \"credits_used\": 0\n}"}</pre>
</div>
</section>
<section id="delivery" className="doc">
<p className="eyebrow">
DELIVERY AND RETRIES
</p>
<h2>
Built for unreliable mornings
</h2>
<p>
Reply with any{" "}
<code className="mono">
2xx
</code>
{" "}within 10 seconds to acknowledge an event. If you don't, we retry with back-off for up to 24 hours. Retries are free. Each event carries a unique{" "}
<code className="mono">
event_id
</code>
{" "}so you can drop duplicates.
</p>
<p>
If an incident changes several times while your server is down, we deliver the latest state when it recovers, not every step in between.
</p>
</section>
<section id="endpoints" className="doc">
<p className="eyebrow">
ENDPOINTS
</p>
<h2>
Endpoint reference
</h2>
</section>
<article id="ep-status" className="ep">
<div className="ep-head">
<span className="badge get">
GET
</span>
<span className="mono ep-path">
/status
</span>
<span className="ep-cost">
1 credit
</span>
</div>
<p>
Network summary for every operator we cover.
</p>
<div className="code">
<div className="code-label">
Request
</div>
<pre className="mono">{"curl https://api.commuttr.co.za/v1/status -H \"Authorization: Bearer $COMMUTTR_KEY\""}</pre>
</div>
<div className="code">
<div className="code-label">
Response 200
</div>
<pre className="mono">{"{ \"operators\": [ { \"operator\": \"Metrorail\", \"status\": \"disrupted\", \"active_incidents\": 2 } ] }"}</pre>
</div>
</article>
<article id="ep-routes" className="ep">
<div className="ep-head">
<span className="badge get">
GET
</span>
<span className="mono ep-path">
/routes/search
</span>
<span className="ep-cost">
1 credit
</span>
</div>
<p>
Find route IDs to monitor. You usually call this once, during setup.
</p>
<div className="tbl">
<table>
<thead>
<tr>
<th>
Parameter
</th>
<th>
Type
</th>
<th>
Description
</th>
</tr>
</thead>
<tbody>
<tr>
<td>
<code className="mono">
q
</code>
</td>
<td>
string
</td>
<td>
Route, line or stop name, e.g. Northern Line
</td>
</tr>
<tr>
<td>
<code className="mono">
operator
</code>
</td>
<td>
string
</td>
<td>
Optional. metrorail, myciti or golden_arrow
</td>
</tr>
</tbody>
</table>
</div>
<div className="code">
<div className="code-label">
Request
</div>
<pre className="mono">{"curl \"https://api.commuttr.co.za/v1/routes/search?q=northern&operator=metrorail\" -H \"Authorization: Bearer $COMMUTTR_KEY\""}</pre>
</div>
<div className="code">
<div className="code-label">
Response 200
</div>
<pre className="mono">{"{ \"routes\": [ { \"route_id\": \"rt_metrorail_northern\", \"operator\": \"Metrorail\", \"name\": \"Northern Line\", \"stops\": 27 } ] }"}</pre>
</div>
</article>
<article id="ep-disruptions" className="ep">
<div className="ep-head">
<span className="badge get">
GET
</span>
<span className="mono ep-path">
/disruptions
</span>
<span className="ep-cost">
1 credit
</span>
</div>
<p>
Active incidents on the routes you name. Supports ETag for free 304 polling.
</p>
<div className="tbl">
<table>
<thead>
<tr>
<th>
Parameter
</th>
<th>
Type
</th>
<th>
Description
</th>
</tr>
</thead>
<tbody>
<tr>
<td>
<code className="mono">
route_id
</code>
</td>
<td>
string, repeatable
</td>
<td>
Routes to check
</td>
</tr>
<tr>
<td>
<code className="mono">
sources
</code>
</td>
<td>
string
</td>
<td>
operator, riders or both. Default: both
</td>
</tr>
<tr>
<td>
<code className="mono">
min_status
</code>
</td>
<td>
string
</td>
<td>
reported, corroborated or confirmed. Default: reported
</td>
</tr>
<tr>
<td>
<code className="mono">
min_severity
</code>
</td>
<td>
string
</td>
<td>
minor_delay, major_delay or suspended
</td>
</tr>
</tbody>
</table>
</div>
<div className="code">
<div className="code-label">
Request
</div>
<pre className="mono">{"curl \"https://api.commuttr.co.za/v1/disruptions?route_id=rt_metrorail_northern&min_status=corroborated\" \\\n  -H \"Authorization: Bearer $COMMUTTR_KEY\""}</pre>
</div>
<div className="code">
<div className="code-label">
Response 200
</div>
<pre className="mono">{"{\n  \"incidents\": [\n    { \"incident_id\": \"inc_8F2K41\", \"status\": \"corroborated\", \"severity\": \"major_delay\",\n      \"route\": \"Northern Line\",\n      \"sources\": { \"rider_reports\": 14, \"operator_release\": null } }\n  ]\n}"}</pre>
</div>
</article>
<article id="ep-scheduled" className="ep">
<div className="ep-head">
<span className="badge get">
GET
</span>
<span className="mono ep-path">
/disruptions/scheduled
</span>
<span className="ep-cost">
1 credit
</span>
</div>
<p>
Planned works and service changes that operators have announced in advance, so you can plan rosters and shifts before the day.
</p>
<div className="tbl">
<table>
<thead>
<tr>
<th>
Parameter
</th>
<th>
Type
</th>
<th>
Description
</th>
</tr>
</thead>
<tbody>
<tr>
<td>
<code className="mono">
route_id
</code>
</td>
<td>
string, repeatable
</td>
<td>
Routes to check
</td>
</tr>
<tr>
<td>
<code className="mono">
from
</code>
</td>
<td>
date
</td>
<td>
Start date. Default: today
</td>
</tr>
<tr>
<td>
<code className="mono">
to
</code>
</td>
<td>
date
</td>
<td>
End date, up to 30 days ahead
</td>
</tr>
</tbody>
</table>
</div>
<div className="code">
<div className="code-label">
Request
</div>
<pre className="mono">{"curl \"https://api.commuttr.co.za/v1/disruptions/scheduled?route_id=rt_myciti_t01&to=2026-12-20\" \\\n  -H \"Authorization: Bearer $COMMUTTR_KEY\""}</pre>
</div>
<div className="code">
<div className="code-label">
Response 200
</div>
<pre className="mono">{"{\n  \"incidents\": [\n    { \"incident_id\": \"inc_2HD90C\", \"status\": \"scheduled\", \"operator\": \"MyCiTi\", \"route\": \"T01\",\n      \"summary\": \"Reduced weekend service for road works\", \"starts_at\": \"2026-12-12T05:00:00+02:00\",\n      \"sources\": { \"operator_release\": { \"publisher\": \"MyCiTi\", \"type\": \"media_release\" } } }\n  ]\n}"}</pre>
</div>
</article>
<article id="ep-nearby" className="ep">
<div className="ep-head">
<span className="badge get">
GET
</span>
<span className="mono ep-path">
/disruptions/nearby
</span>
<span className="ep-cost">
5 credits
</span>
</div>
<p>
Every active incident within a radius of a site, such as an office or campus, across all operators.
</p>
<div className="tbl">
<table>
<thead>
<tr>
<th>
Parameter
</th>
<th>
Type
</th>
<th>
Description
</th>
</tr>
</thead>
<tbody>
<tr>
<td>
<code className="mono">
lat
</code>
</td>
<td>
number
</td>
<td>
Latitude
</td>
</tr>
<tr>
<td>
<code className="mono">
lng
</code>
</td>
<td>
number
</td>
<td>
Longitude
</td>
</tr>
<tr>
<td>
<code className="mono">
radius_m
</code>
</td>
<td>
integer
</td>
<td>
Up to 5,000. Default 1,000
</td>
</tr>
</tbody>
</table>
</div>
<div className="code">
<div className="code-label">
Request
</div>
<pre className="mono">{"curl \"https://api.commuttr.co.za/v1/disruptions/nearby?lat=-33.9221&lng=18.4231&radius_m=1500\" \\\n  -H \"Authorization: Bearer $COMMUTTR_KEY\""}</pre>
</div>
<div className="code">
<div className="code-label">
Response 200
</div>
<pre className="mono">{"{ \"incidents\": [ { \"incident_id\": \"inc_8F2K41\", \"route\": \"Northern Line\", \"distance_m\": 420 } ] }"}</pre>
</div>
</article>
<article id="ep-impact" className="ep">
<div className="ep-head">
<span className="badge get">
GET
</span>
<span className="mono ep-path">
/commute-impact
</span>
<span className="ep-cost">
5 credits
</span>
</div>
<p>
Which of your registered worker profiles are affected right now, and by how much. Business plan and above. Register your workplaces and where their workers commute from with{" "}
<a href="#ep-sites">POST /sites</a>
{" "}first.
</p>
<div className="tbl">
<table>
<thead>
<tr>
<th>
Parameter
</th>
<th>
Type
</th>
<th>
Description
</th>
</tr>
</thead>
<tbody>
<tr>
<td>
<code className="mono">
site_id
</code>
</td>
<td>
string
</td>
<td>
Optional. Limit to one workplace
</td>
</tr>
</tbody>
</table>
</div>
<div className="code">
<div className="code-label">
Request
</div>
<pre className="mono">{"curl https://api.commuttr.co.za/v1/commute-impact -H \"Authorization: Bearer $COMMUTTR_KEY\""}</pre>
</div>
<div className="code">
<div className="code-label">
Response 200
</div>
<pre className="mono">{"{\n  \"affected_workers\": 23,\n  \"by_route\": [ { \"route\": \"Northern Line\", \"workers\": 23, \"expected_delay_min\": 40 } ]\n}"}</pre>
</div>
</article>
<article id="ep-sites" className="ep">
<div className="ep-head">
<span className="badge post">
POST
</span>
<span className="mono ep-path">
/sites
</span>
<span className="ep-cost">
0 credits
</span>
</div>
<p>
Register a workplace and where its workers commute from: your worker profiles. Commute impact counts the workers on every site you register. Business plan and above. Business covers up to 10 sites and 100 workers across them; Enterprise is priced by site and has no worker limit. A worker count is a head-count per area, never a person.
</p>
<div className="tbl">
<table>
<thead>
<tr>
<th>
Parameter
</th>
<th>
Type
</th>
<th>
Description
</th>
</tr>
</thead>
<tbody>
<tr>
<td>
<code className="mono">
name
</code>
</td>
<td>
string
</td>
<td>
What your team calls the site, e.g. Bellville depot
</td>
</tr>
<tr>
<td>
<code className="mono">
lat, lon
</code>
</td>
<td>
number
</td>
<td>
Where it is, in the Cape Town metro
</td>
</tr>
<tr>
<td>
<code className="mono">
radius_m
</code>
</td>
<td>
number
</td>
<td>
Optional. 100 to 10,000; default 1,000
</td>
</tr>
<tr>
<td>
<code className="mono">
catchments
</code>
</td>
<td>
array
</td>
<td>
Where workers come from: <code className="mono">{"{ \"area_id\": 1959, \"workers\": 40 }"}</code>. Find area ids with GET /areas
</td>
</tr>
</tbody>
</table>
</div>
<div className="code">
<div className="code-label">
Request
</div>
<pre className="mono">{"curl -X POST https://api.commuttr.co.za/v1/sites \\\n  -H \"Authorization: Bearer $COMMUTTR_KEY\" \\\n  -H \"Content-Type: application/json\" \\\n  -d '{\n    \"name\": \"Bellville depot\", \"lat\": -33.902, \"lon\": 18.629,\n    \"catchments\": [ { \"area_id\": 1959, \"workers\": 40 } ]\n  }'"}</pre>
</div>
<div className="code">
<div className="code-label">
Response 200
</div>
<pre className="mono">{"{ \"site_id\": \"site_12\", \"name\": \"Bellville depot\", \"workers\": 40,\n  \"catchments\": [ { \"area_id\": 1959, \"area_name\": \"Khayelitsha\", \"workers\": 40 } ], \"ready\": false }"}</pre>
</div>
<p>
<code className="mono">ready</code> turns true within a minute, once we have worked out the routes between each area and the site. Going over your plan's workers answers 403 and saves nothing. The rest of the set, all at 0 credits:
</p>
<div className="tbl">
<table>
<thead>
<tr>
<th>
Method
</th>
<th>
Path
</th>
<th>
What it does
</th>
</tr>
</thead>
<tbody>
<tr>
<td>
<code className="mono">
GET
</code>
</td>
<td>
<code className="mono">
/areas?q=khaye
</code>
</td>
<td>
Find area ids by name, at least 2 letters
</td>
</tr>
<tr>
<td>
<code className="mono">
GET
</code>
</td>
<td>
<code className="mono">
/sites
</code>
</td>
<td>
Your sites, workers used and your plan's allowance
</td>
</tr>
<tr>
<td>
<code className="mono">
PUT
</code>
</td>
<td>
<code className="mono">
{"/sites/{site_id}"}
</code>
</td>
<td>
Change a site; send only the fields that change
</td>
</tr>
<tr>
<td>
<code className="mono">
DELETE
</code>
</td>
<td>
<code className="mono">
{"/sites/{site_id}"}
</code>
</td>
<td>
Remove a site. Always allowed, so you can get back under your plan
</td>
</tr>
</tbody>
</table>
</div>
</article>
<article id="ep-webhooks" className="ep">
<div className="ep-head">
<span className="badge post">
POST
</span>
<span className="mono ep-path">
/webhooks
</span>
<span className="ep-cost">
0 credits
</span>
</div>
<p>
Create a webhook subscription. Returns the signing secret once, so store it safely.
</p>
<div className="tbl">
<table>
<thead>
<tr>
<th>
Parameter
</th>
<th>
Type
</th>
<th>
Description
</th>
</tr>
</thead>
<tbody>
<tr>
<td>
<code className="mono">
url
</code>
</td>
<td>
string
</td>
<td>
HTTPS endpoint
</td>
</tr>
<tr>
<td>
<code className="mono">
route_ids
</code>
</td>
<td>
array
</td>
<td>
Routes to watch
</td>
</tr>
<tr>
<td>
<code className="mono">
min_status
</code>
</td>
<td>
string
</td>
<td>
Default: corroborated
</td>
</tr>
<tr>
<td>
<code className="mono">
min_severity
</code>
</td>
<td>
string
</td>
<td>
Default: minor_delay
</td>
</tr>
</tbody>
</table>
</div>
<div className="code">
<div className="code-label">
Request
</div>
<pre className="mono">{"See Setting up webhooks above"}</pre>
</div>
<div className="code">
<div className="code-label">
Response 200
</div>
<pre className="mono">{"{ \"webhook_id\": \"wh_31QX\", \"secret\": \"whsec_\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\", \"route_ids\": [\"rt_metrorail_northern\"] }"}</pre>
</div>
</article>
<article id="ep-usage" className="ep">
<div className="ep-head">
<span className="badge get">
GET
</span>
<span className="mono ep-path">
/usage
</span>
<span className="ep-cost">
0 credits
</span>
</div>
<p>
Your plan, today's usage and when credits reset.
</p>
<div className="code">
<div className="code-label">
Request
</div>
<pre className="mono">{"curl https://api.commuttr.co.za/v1/usage -H \"Authorization: Bearer $COMMUTTR_KEY\""}</pre>
</div>
<div className="code">
<div className="code-label">
Response 200
</div>
<pre className="mono">{"{ \"plan\": \"business\", \"limit\": 1000, \"used\": 212, \"remaining\": 788, \"resets_at\": \"2026-12-06T00:00:00+02:00\" }"}</pre>
</div>
</article>
<section id="errors" className="doc">
<p className="eyebrow">
ERRORS
</p>
<h2>
When something goes wrong
</h2>
<p>
Errors use standard HTTP status codes and a JSON body:{" "}
<code className="mono">
{"{\"error\": \"message\"}"}
</code>
.
</p>
<div className="tbl">
<table>
<thead>
<tr>
<th>
Status
</th>
<th>
Meaning
</th>
</tr>
</thead>
<tbody>
<tr>
<td>
<code className="mono">
400
</code>
</td>
<td>
A parameter is missing or invalid
</td>
</tr>
<tr>
<td>
<code className="mono">
401
</code>
</td>
<td>
Missing or invalid API key
</td>
</tr>
<tr>
<td>
<code className="mono">
403
</code>
</td>
<td>
Your plan doesn't include this endpoint or use
</td>
</tr>
<tr>
<td>
<code className="mono">
404
</code>
</td>
<td>
Route or incident not found
</td>
</tr>
<tr>
<td>
<code className="mono">
429
</code>
</td>
<td>
Daily credits used up. See x-ratelimit-reset
</td>
</tr>
<tr>
<td>
<code className="mono">
5xx
</code>
</td>
<td>
Our fault. Retry with back-off
</td>
</tr>
</tbody>
</table>
</div>
</section>
<section id="support" className="doc">
<p className="eyebrow">
SUPPORT
</p>
<h2>
Talk to a person
</h2>
<p>
Email{" "}
<a className="link" href="mailto:hello@commuttr.co.za?subject=Commuttr%20API%20support">
hello@commuttr.co.za
</a>
{" "}with your key prefix, never the full key, and the request that failed. Business and Enterprise customers get a reply within one working day.
</p>
<p>
See or cancel your plan at{" "}
<a className="link" href="/api/manage">
commuttr.co.za/api/manage
</a>
, or from your server with <code>GET /api/billing/subscription</code> and <code>POST /api/billing/subscription/cancel</code> on <code>https://api.commuttr.co.za</code>, sending your live key as the bearer token. Use of the API is under the{" "}
<a className="link" href="/api/terms">
API terms
</a>
.
</p>
</section>
</main>
</div>
{/* FOOTER */}
<footer style={{ padding: "40px 16px 24px", background: "radial-gradient(160% 100% at 50% 100%, rgba(255,74,10,.22) 0%, rgba(255,140,90,.12) 35%, rgba(250,244,238,0) 75%), #FAF4EE" }}>
<div style={{ maxWidth: "1376px", margin: "0 auto" }}>
<div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "16px", fontSize: "15px", fontWeight: "500" }}>
<a href="/">
← Back to Commuttr
</a>
<a href="/api">
API packages and pricing
</a>
</div>
<img src={wordmarkDark} alt="" aria-hidden="true" style={{ display: "block", width: "100%", height: "auto", margin: "56px 0 0" }} />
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
