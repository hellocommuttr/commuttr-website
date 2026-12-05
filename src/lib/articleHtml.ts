// Turns article blocks into HTML. Shared by the blog pages and the build-time
// pre-renderer, so what Google reads matches what visitors see.
import type { Article, Block } from "../data/articles.ts"

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
}

/** Inline markup: [label](url) links and **bold**. Article text is our own, but it is escaped anyway. */
export function inlineHtml(text: string): string {
  let out = escapeHtml(text)
  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, label: string, href: string) => {
    const external = /^https?:\/\//.test(href)
    const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : ""
    return `<a href="${href}"${attrs}>${label}</a>`
  })
  return out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
}

export function blockHtml(block: Block): string {
  switch (block.type) {
    case "p":
      return `<p>${inlineHtml(block.text)}</p>`
    case "h2":
      return `<h2>${inlineHtml(block.text)}</h2>`
    case "ul":
      return `<ul>${block.items.map((i) => `<li>${inlineHtml(i)}</li>`).join("")}</ul>`
    case "quote":
      return `<blockquote><p>${inlineHtml(block.text)}</p>${block.cite ? `<cite>${inlineHtml(block.cite)}</cite>` : ""}</blockquote>`
  }
}

export function articleBodyHtml(article: Article): string {
  return article.body.map(blockHtml).join("\n")
}

/** Plain text of an article, for word counts and structured data. */
export function articlePlainText(article: Article): string {
  const strip = (t: string) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "")
  return article.body
    .flatMap((b) => (b.type === "ul" ? b.items : [b.text]))
    .map(strip)
    .join(" ")
}
