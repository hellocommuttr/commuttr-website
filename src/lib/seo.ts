import { DEFAULT_IMAGE, SITE_URL, type PageMeta } from "@/data/routes"

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement("meta")
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute("content", content)
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!el) {
    el = document.createElement("link")
    el.setAttribute("rel", "canonical")
    document.head.appendChild(el)
  }
  el.setAttribute("href", href)
}

/**
 * Updates the document title, meta description, canonical link, and social
 * preview tags for the current client-side route. The build also writes these
 * into each page's HTML (see vite.config.ts), so crawlers see them without
 * running JavaScript.
 */
export function setPageMeta({ title, description, path, image, type }: PageMeta) {
  const url = `${SITE_URL}${path}`
  const imageUrl = `${SITE_URL}${image ?? DEFAULT_IMAGE}`

  document.title = title
  upsertMeta("name", "description", description)
  upsertCanonical(url)

  upsertMeta("property", "og:type", type ?? "website")
  upsertMeta("property", "og:title", title)
  upsertMeta("property", "og:description", description)
  upsertMeta("property", "og:url", url)
  upsertMeta("property", "og:image", imageUrl)

  upsertMeta("name", "twitter:card", image ? "summary_large_image" : "summary")
  upsertMeta("name", "twitter:title", title)
  upsertMeta("name", "twitter:description", description)
  upsertMeta("name", "twitter:image", imageUrl)
}
