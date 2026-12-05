/**
 * Build step: writes an HTML file for every page with its own title,
 * description, canonical URL, social preview tags and structured data, plus
 * the full text of the blog and each article. Search engines and link
 * previews read these without running JavaScript; the React app then takes
 * over in the browser. Also writes sitemap.xml.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import type { Plugin, ResolvedConfig } from "vite"

import { ARTICLES_CHRONOLOGICAL, FOUNDERS, formatDate, type Article } from "./src/data/articles.ts"
import { DEFAULT_IMAGE, SITE_URL, allRoutes, type PageMeta, type Route } from "./src/data/routes.ts"
import { articleBodyHtml, articlePlainText } from "./src/lib/articleHtml.ts"

const SOCIALS = [
  "https://www.linkedin.com/company/commuttr/",
  "https://www.instagram.com/p/DbiYzVECBAw/",
  "https://www.facebook.com/profile.php?id=61591064297485",
]

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")

const abs = (path: string) => `${SITE_URL}${path}`

function person(f: { name: string; role: string }) {
  return { "@type": "Person", name: f.name, jobTitle: f.role, worksFor: { "@type": "Organization", name: "Commuttr" } }
}

const ORGANIZATION = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "Commuttr",
  url: `${SITE_URL}/`,
  logo: abs("/favicon.png"),
  email: "hello@commuttr.co.za",
  description:
    "Commuttr is a South African public transport journey planner and disruption data company, starting in Cape Town with Metrorail, MyCiTi and Golden Arrow.",
  areaServed: "Cape Town, South Africa",
  sameAs: SOCIALS,
  founder: [person(FOUNDERS.ceo), person(FOUNDERS.cto)],
}

function structuredData(route: Route): object[] {
  const graph: object[] = [ORGANIZATION]
  if (route.kind === "home") {
    graph.push({ "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: "Commuttr", url: `${SITE_URL}/`, publisher: { "@id": ORGANIZATION["@id"] } })
  }
  if (route.kind === "blog") {
    graph.push({
      "@type": "Blog",
      name: "Commuttr Blog",
      url: abs("/blog"),
      publisher: { "@id": ORGANIZATION["@id"] },
      blogPost: ARTICLES_CHRONOLOGICAL.map((a) => ({
        "@type": "BlogPosting",
        headline: a.title,
        datePublished: a.date,
        url: abs(`/blog/${a.slug}`),
      })),
    })
  }
  if (route.kind === "article" && route.article) {
    const a = route.article
    const text = articlePlainText(a)
    const mentioned = Object.values(FOUNDERS).filter((f) => text.includes(f.name))
    graph.push({
      "@type": "NewsArticle",
      headline: a.title,
      description: a.description,
      image: [abs(a.image)],
      datePublished: a.date,
      dateModified: a.date,
      author: { "@id": ORGANIZATION["@id"] },
      publisher: { "@id": ORGANIZATION["@id"] },
      mainEntityOfPage: abs(`/blog/${a.slug}`),
      keywords: a.tags.join(", "),
      wordCount: text.split(/\s+/).length,
      ...(mentioned.length ? { mentions: mentioned.map(person) } : {}),
    })
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Commuttr", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Blog", item: abs("/blog") },
        { "@type": "ListItem", position: 3, name: a.title, item: abs(`/blog/${a.slug}`) },
      ],
    })
  }
  return graph
}

function headTags(meta: PageMeta, route: Route): string {
  const url = abs(meta.path)
  const image = abs(meta.image ?? DEFAULT_IMAGE)
  const tags = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${meta.type ?? "website"}" />`,
    `<meta property="og:site_name" content="Commuttr" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta name="twitter:card" content="${meta.image ? "summary_large_image" : "summary"}" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
  ]
  if (meta.publishedTime) tags.push(`<meta property="article:published_time" content="${meta.publishedTime}" />`)
  const ld = JSON.stringify({ "@context": "https://schema.org", "@graph": structuredData(route) }).replace(/</g, "\\u003c")
  tags.push(`<script type="application/ld+json">${ld}</script>`)
  return tags.map((t) => `    ${t}`).join("\n")
}

/** Removes the template's page-specific tags so headTags() can replace them. */
function stripPageTags(html: string): string {
  return html
    .replace(/\s*<title>[\s\S]*?<\/title>/, "")
    .replace(/\s*<meta\s+name="description"[\s\S]*?\/>/, "")
    .replace(/\s*<link\s+rel="canonical"[^>]*\/>/, "")
    .replace(/\s*<meta\s+property="(?:og|article):[^"]+"[\s\S]*?\/>/g, "")
    .replace(/\s*<meta\s+name="twitter:[^"]+"[\s\S]*?\/>/g, "")
}

function articleCardHtml(a: Article): string {
  return `<li><a href="/blog/${a.slug}"><time datetime="${a.date}">${formatDate(a.date)}</time><h2>${esc(a.title)}</h2><p>${esc(a.description)}</p></a></li>`
}

/** Readable page content for crawlers. React replaces it when the app starts. */
function bodyHtml(route: Route, base: string): string {
  if (route.kind === "blog") {
    return `<main class="prerender"><h1>Commuttr Blog: News and milestones</h1><ol>${ARTICLES_CHRONOLOGICAL.map(articleCardHtml).join("")}</ol></main>`
  }
  if (route.kind === "article" && route.article) {
    const a = route.article
    const img = `${base.replace(/\/$/, "")}${a.image}`
    return `<main class="prerender"><article><p><a href="/blog">Commuttr Blog</a></p><h1>${esc(a.title)}</h1><p><time datetime="${a.date}">${formatDate(a.date)}</time></p><p>${esc(a.description)}</p><figure><img src="${img}" alt="${esc(a.imageAlt)}" /><figcaption>Image: ${esc(a.imageCredit)}</figcaption></figure>${articleBodyHtml(a)}</article></main>`
  }
  return ""
}

/** "/" -> index.html, "/api" -> api.html, "/blog/x" -> blog/x.html */
function outFile(path: string): string {
  return path === "/" ? "index.html" : `${path.slice(1)}.html`
}

function sitemap(routes: Route[]): string {
  const today = new Date().toISOString().slice(0, 10)
  const urls = routes.map((r) => {
    const priority = r.kind === "home" ? "1.0" : r.kind === "article" ? "0.7" : r.kind === "privacy" ? "0.3" : "0.6"
    const lastmod = r.article?.date ?? today
    return `  <url>\n    <loc>${abs(r.meta.path)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <priority>${priority}</priority>\n  </url>`
  })
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`
}

export function prerender(): Plugin {
  let config: ResolvedConfig
  return {
    name: "commuttr-prerender",
    apply: "build",
    configResolved(c) {
      config = c
    },
    closeBundle() {
      const outDir = config.build.outDir
      const template = stripPageTags(readFileSync(join(outDir, "index.html"), "utf8"))
      const routes = allRoutes()
      for (const route of routes) {
        const html = template
          .replace("</head>", `${headTags(route.meta, route)}\n  </head>`)
          .replace('<div id="root"></div>', `<div id="root">${bodyHtml(route, config.base)}</div>`)
        const file = join(outDir, outFile(route.meta.path))
        mkdirSync(dirname(file), { recursive: true })
        writeFileSync(file, html)
      }
      writeFileSync(join(outDir, "sitemap.xml"), sitemap(routes))
      config.logger.info(`prerendered ${routes.length} pages and sitemap.xml`)
    },
  }
}
