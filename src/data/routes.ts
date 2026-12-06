/**
 * Every page's path, title and description. Plain data, shared by the app's
 * router and the build-time pre-renderer in vite.config.ts.
 */
import { ARTICLES_CHRONOLOGICAL, findArticle, type Article } from "./articles.ts"

export const SITE_URL = "https://commuttr.co.za"
export const DEFAULT_IMAGE = "/favicon.png"

export type PageKind = "home" | "api" | "docs" | "terms" | "manage" | "partner" | "privacy" | "blog" | "article" | "welcome" | "confirm"

export type PageMeta = {
  title: string
  description: string
  /** Canonical path, e.g. "/" or "/blog/some-article". */
  path: string
  /** Site-relative image path for social previews. */
  image?: string
  type?: "website" | "article"
  publishedTime?: string
}

export const PAGES: Record<Exclude<PageKind, "article" | "welcome" | "confirm">, PageMeta> = {
  home: {
    title: "Commuttr: Intelligent Journey Planning for South Africa",
    description:
      "Commuttr helps South African commuters discover routes, compare transport options, estimate fares, and navigate public transport with confidence.",
    path: "/",
  },
  api: {
    title: "Disruptions API: Packages and Pricing | Commuttr",
    description:
      "Operator releases and rider reports for Metrorail, MyCiTi and Golden Arrow in one disruption feed. Webhook alerts, fair credit-based pricing and enterprise plans priced by site.",
    path: "/api",
  },
  docs: {
    title: "API Docs | Commuttr",
    description:
      "Reference documentation for the Commuttr Disruptions API: authentication, credits and rate limits, webhooks, incident statuses and endpoints.",
    path: "/docs",
  },
  terms: {
    title: "API Terms | Commuttr",
    description:
      "The terms for using the Commuttr Disruptions API: what each package allows, keys, payment and cancelling, and how the terms are enforced.",
    path: "/api/terms",
  },
  manage: {
    title: "Manage or Cancel Your API Plan | Commuttr",
    description: "See your Commuttr API plan, when it renews, and cancel it, with your live key.",
    path: "/api/manage",
  },
  partner: {
    title: "Partner With Us | Commuttr",
    description:
      "Partner with Commuttr to help build South Africa's intelligent journey planning platform for commuters, transport operators, and institutions.",
    path: "/partner",
  },
  privacy: {
    title: "Privacy Policy | Commuttr",
    description:
      "Read how Commuttr collects, uses, and protects the personal information of website visitors and commuters, in line with South Africa's POPIA.",
    path: "/privacy",
  },
  blog: {
    title: "Blog: News and Milestones | Commuttr",
    description:
      "News from the Commuttr team: launches, TerraFoundry, AfricArena, media features and recognition.",
    path: "/blog",
  },
}

export function articleMeta(article: Article): PageMeta {
  return {
    title: `${article.title} | Commuttr`,
    description: article.description,
    path: `/blog/${article.slug}`,
    image: article.image,
    type: "article",
    publishedTime: article.date,
  }
}

/** Where Paystack returns a customer: not a page to list or pre-render. */
export const WELCOME: PageMeta = {
  title: "Your API keys | Commuttr",
  description: "Your Commuttr Disruptions API keys.",
  path: "/api/welcome",
}

/** The link in the free-key code email: not a page to list or pre-render. */
export const CONFIRM: PageMeta = {
  title: "Confirm your email | Commuttr",
  description: "Enter the code we emailed to see your Commuttr API keys.",
  path: "/api/confirm",
}

const ALIASES: Record<string, Exclude<PageKind, "article" | "welcome" | "confirm">> = {
  "/": "home",
  "/api": "api",
  "/docs": "docs",
  "/api/terms": "terms",
  "/api-terms": "terms",
  "/api/manage": "manage",
  "/api/cancel": "manage",
  "/partner": "partner",
  "/contact": "partner",
  "/partner-with-us": "partner",
  "/privacy": "privacy",
  "/privacy-policy": "privacy",
  "/blog": "blog",
}

export type Route = { kind: PageKind; meta: PageMeta; article?: Article }

/** Maps a URL path to a page. Unknown paths show the homepage. */
export function resolveRoute(pathname: string): Route {
  const path = pathname.replace(/\.html$/, "").replace(/\/+$/, "") || "/"
  if (path === "/api/welcome") return { kind: "welcome", meta: WELCOME }
  if (path === "/api/confirm") return { kind: "confirm", meta: CONFIRM }
  const blogMatch = path.match(/^\/blog\/([\w-]+)$/)
  if (blogMatch) {
    const article = findArticle(blogMatch[1])
    if (article) return { kind: "article", meta: articleMeta(article), article }
    return { kind: "blog", meta: PAGES.blog }
  }
  const kind = ALIASES[path] ?? "home"
  return { kind, meta: PAGES[kind] }
}

/** Every canonical URL path, for pre-rendering and the sitemap. */
export function allRoutes(): Route[] {
  const pages = (Object.keys(PAGES) as Exclude<PageKind, "article" | "welcome" | "confirm">[]).map((kind) => ({ kind, meta: PAGES[kind] }))
  const articles = ARTICLES_CHRONOLOGICAL.map((article) => ({
    kind: "article" as const,
    meta: articleMeta(article),
    article,
  }))
  return [...pages, ...articles]
}
