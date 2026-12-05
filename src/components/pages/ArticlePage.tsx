import * as React from "react"

import { SiteShell } from "@/components/redesign/SiteChrome"
import { ARTICLES_CHRONOLOGICAL, formatDate, type Article } from "@/data/articles"
import { articleBodyHtml } from "@/lib/articleHtml"
import "./ArticlePage.css"

const asset = (path: string) => `${import.meta.env.BASE_URL.replace(/\/$/, "")}${path}`

function Neighbour({ article, label, align }: { article?: Article; label: string; align: "left" | "right" }) {
  if (!article) return <div className="hidden flex-1 md:block" />
  return (
    <a
      href={`/blog/${article.slug}`}
      className={`flex min-w-0 flex-[1_1_280px] flex-col gap-1.5 rounded-3xl bg-white p-6 ${align === "right" ? "md:text-right" : ""}`}
    >
      <span className="text-[13px] font-medium text-[#B83300]">{label}</span>
      <span className="j text-[18px] leading-[1.3] tracking-[-0.02em]">{article.title}</span>
      <span className="text-[13px] text-[#665F5C]">{formatDate(article.date)}</span>
    </a>
  )
}

export function ArticlePage({ article }: { article: Article }) {
  React.useEffect(() => {
    window.scrollTo(0, 0)
  }, [article.slug])

  const i = ARTICLES_CHRONOLOGICAL.findIndex((a) => a.slug === article.slug)
  const previous = ARTICLES_CHRONOLOGICAL[i - 1]
  const next = ARTICLES_CHRONOLOGICAL[i + 1]

  return (
    <SiteShell>
      <article className="px-4 pb-24 pt-6 md:pt-10">
        <header className="mx-auto max-w-[760px]">
          <a href="/blog" className="text-[14px] font-medium text-[#665F5C]">
            ← All articles
          </a>
          <p className="mt-8 text-[13px] font-medium tracking-[0.04em] text-[#B83300]">
            <time dateTime={article.date}>{formatDate(article.date)}</time>
            <span className="mx-2 text-[#E0B9A6]">·</span>
            {article.tags.join(", ")}
          </p>
          <h1 className="j mt-3 text-[clamp(32px,4vw,52px)] leading-[1.08] tracking-[-0.045em]">{article.title}</h1>
          <p className="mt-5 text-[19px] leading-[1.55] text-[#665F5C]">{article.description}</p>
        </header>

        <figure className="mx-auto mt-10 max-w-[960px]">
          <div className="flex justify-center overflow-hidden rounded-[28px] bg-[#161414]">
            <img
              src={asset(article.image)}
              alt={article.imageAlt}
              className="block max-h-[640px] w-auto max-w-full"
            />
          </div>
          <figcaption className="mt-3 text-center text-[13px] text-[#8A817D]">Image: {article.imageCredit}</figcaption>
        </figure>

        <div
          className="article-body mx-auto mt-12 max-w-[680px]"
          dangerouslySetInnerHTML={{ __html: articleBodyHtml(article) }}
        />

        <aside className="mx-auto mt-14 max-w-[760px] rounded-[28px] bg-[#161414] p-8 text-[#FAF4EE] md:p-10">
          <h2 className="j text-[24px] tracking-[-0.03em]">Plan your next trip with Commuttr</h2>
          <p className="mt-2 text-[15.5px] leading-[1.6] text-[rgba(250,244,238,.72)]">
            Routes, fares, departure times and disruption reports for Metrorail, MyCiTi and Golden Arrow in one place.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="https://app.commuttr.co.za"
              className="rounded-full bg-[#FF4A0A] px-5 py-3.5 text-[15px] font-medium text-white"
            >
              Try Commuttr →
            </a>
            <a href="/partner" className="rounded-full bg-[#FAF4EE] px-5 py-3.5 text-[15px] font-medium text-[#161414]">
              Partner with us
            </a>
          </div>
        </aside>

        <nav aria-label="More articles" className="mx-auto mt-6 flex max-w-[760px] flex-wrap gap-4">
          <Neighbour article={previous} label="← Earlier" align="left" />
          <Neighbour article={next} label="Later →" align="right" />
        </nav>
      </article>
    </SiteShell>
  )
}
