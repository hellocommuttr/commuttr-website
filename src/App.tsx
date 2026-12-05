import * as React from "react"

import { Nav } from "@/components/sections/Nav"
import { HomePage } from "@/components/redesign/HomePage"
import { ApiPage } from "@/components/redesign/ApiPage"
import { DocsPage } from "@/components/redesign/DocsPage"
import { PartnerPage } from "@/components/pages/PartnerPage"
import { PrivacyPage } from "@/components/pages/PrivacyPage"
import { Footer } from "@/components/sections/Footer"
import { setPageMeta } from "@/lib/seo"

const HOME_META = {
  title: "Commuttr: Intelligent Journey Planning for South Africa",
  description:
    "Commuttr helps South African commuters discover routes, compare transport options, estimate fares, and navigate public transport with confidence.",
  path: "/",
}

const PARTNER_META = {
  title: "Partner With Us | Commuttr",
  description:
    "Partner with Commuttr to help build South Africa's intelligent journey planning platform for commuters, transport operators, and institutions.",
  path: "/partner",
}

const API_META = {
  title: "Disruptions API: Packages and Pricing | Commuttr",
  description:
    "Operator releases and rider reports for Metrorail, MyCiTi and Golden Arrow in one disruption feed. Webhook alerts, fair credit-based pricing and enterprise plans priced by site.",
  path: "/api",
}

const DOCS_META = {
  title: "API Docs | Commuttr",
  description:
    "Reference documentation for the Commuttr Disruptions API: authentication, credits and rate limits, webhooks, incident statuses and endpoints.",
  path: "/docs",
}

const PRIVACY_META = {
  title: "Privacy Policy | Commuttr",
  description:
    "Read how Commuttr collects, uses, and protects the personal information of website visitors and commuters, in line with South Africa's POPIA.",
  path: "/privacy",
}

export default function App() {
  const [path, setPath] = React.useState(() => window.location.pathname)

  React.useEffect(() => {
    const onLocationChange = () => {
      setPath(window.location.pathname)
    }
    window.addEventListener("popstate", onLocationChange)
    return () => window.removeEventListener("popstate", onLocationChange)
  }, [])

  const isPartnerPage =
    path === "/partner" ||
    path === "/contact" ||
    path === "/partner-with-us"

  const isPrivacyPage =
    path === "/privacy" ||
    path === "/privacy-policy"

  const isApiPage = path === "/api" || path === "/api/"
  const isDocsPage = path === "/docs" || path === "/docs/"

  React.useEffect(() => {
    setPageMeta(
      isPartnerPage
        ? PARTNER_META
        : isPrivacyPage
          ? PRIVACY_META
          : isApiPage
            ? API_META
            : isDocsPage
              ? DOCS_META
              : HOME_META,
    )
  }, [isPartnerPage, isPrivacyPage, isApiPage, isDocsPage])

  React.useEffect(() => {
    const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag
    if (typeof gtag !== "function") return
    gtag("event", "page_view", {
      page_path: path,
      page_location: window.location.href,
      page_title: document.title,
    })
  }, [path])

  // The redesigned pages bring their own navigation and footer.
  if (isApiPage) return <ApiPage />
  if (isDocsPage) return <DocsPage />
  if (!isPartnerPage && !isPrivacyPage) return <HomePage />

  return (
    <div className="relative min-h-screen bg-ink">
      <Nav />
      <main>{isPartnerPage ? <PartnerPage /> : <PrivacyPage />}</main>
      <Footer />
    </div>
  )
}
