import * as React from "react"

import { HomePage } from "@/components/redesign/HomePage"
import { ApiPage } from "@/components/redesign/ApiPage"
import { DocsPage } from "@/components/redesign/DocsPage"
import { WelcomePage } from "@/components/redesign/WelcomePage"
import { ConfirmPage } from "@/components/redesign/ConfirmPage"
import { ApiTermsPage } from "@/components/redesign/ApiTermsPage"
import { ManagePlanPage } from "@/components/redesign/ManagePlanPage"
import { PartnerPage } from "@/components/pages/PartnerPage"
import { PrivacyPage } from "@/components/pages/PrivacyPage"
import { BlogPage } from "@/components/pages/BlogPage"
import { ArticlePage } from "@/components/pages/ArticlePage"
import { resolveRoute } from "@/data/routes"
import { setPageMeta } from "@/lib/seo"
import { installClickTracking } from "@/lib/analytics"

export default function App() {
  const [path, setPath] = React.useState(() => window.location.pathname)

  React.useEffect(() => {
    const onLocationChange = () => {
      setPath(window.location.pathname)
    }
    window.addEventListener("popstate", onLocationChange)
    return () => window.removeEventListener("popstate", onLocationChange)
  }, [])

  const route = resolveRoute(path)

  React.useEffect(() => {
    setPageMeta(route.meta)
  }, [route.meta])

  React.useEffect(() => {
    const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag
    if (typeof gtag !== "function") return
    gtag("event", "page_view", {
      page_path: path,
      page_location: window.location.href,
      page_title: document.title,
    })
  }, [path])

  React.useEffect(() => installClickTracking(), [])

  // When arriving from another page on a link like /#faq, scroll to that
  // section once it has rendered.
  React.useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (!id) return
    // Jump without smooth scrolling, and again once images have loaded and the
    // layout has settled, so the section lands at the top of the screen.
    const jump = () => document.getElementById(id)?.scrollIntoView({ behavior: "instant" })
    const timer = window.setTimeout(jump, 50)
    if (document.readyState !== "complete") window.addEventListener("load", jump, { once: true })
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener("load", jump)
    }
  }, [])

  // Every page brings the shared navigation and footer itself.
  switch (route.kind) {
    case "api":
      return <ApiPage />
    case "docs":
      return <DocsPage />
    case "welcome":
      return <WelcomePage />
    case "confirm":
      return <ConfirmPage />
    case "terms":
      return <ApiTermsPage />
    case "manage":
      return <ManagePlanPage />
    case "partner":
      return <PartnerPage />
    case "privacy":
      return <PrivacyPage />
    case "blog":
      return <BlogPage />
    case "article":
      return route.article ? <ArticlePage article={route.article} /> : <BlogPage />
    default:
      return <HomePage />
  }
}
