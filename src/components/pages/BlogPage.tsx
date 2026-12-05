import * as React from "react"

import { SiteShell } from "@/components/redesign/SiteChrome"
import { ARTICLES_CHRONOLOGICAL, formatDate, type Article } from "@/data/articles"

const asset = (path: string) => `${import.meta.env.BASE_URL.replace(/\/$/, "")}${path}`

/** Newest first. */
const ARTICLES_LATEST_FIRST = [...ARTICLES_CHRONOLOGICAL].reverse()

function ArticleCard({ article, index }: { article: Article; index: number }) {
  return (
    <li className="flex">
      <a
        href={`/blog/${article.slug}`}
        className="group flex w-full flex-col overflow-hidden rounded-3xl bg-white transition hover:opacity-100 hover:shadow-[0_1px_2px_rgba(0,0,0,.06),0_24px_48px_-24px_rgba(22,20,20,.25)]"
      >
        <div className="bg-[#F4EDE5]">
          <img
            src={asset(article.image)}
            alt={article.imageAlt}
            loading={index < 3 ? "eager" : "lazy"}
            className="block aspect-[16/10] w-full object-cover"
            style={{ objectPosition: article.imageFocus ?? "50% 50%" }}
          />
        </div>
        <div className="flex flex-1 flex-col gap-3 p-6 md:p-7">
          <p className="text-[13px] font-medium text-[#665F5C]">
            <time dateTime={article.date}>{formatDate(article.date)}</time>
            <span className="mx-2 text-[#C9BEB5]">·</span>
            {article.tags[0]}
          </p>
          <h2 className="j text-[21px] leading-[1.25] tracking-[-0.03em] group-hover:text-[#B83300]">
            {article.title}
          </h2>
          <p className="text-[15px] leading-[1.6] text-[#665F5C]">{article.description}</p>
          <span className="mt-auto pt-2 text-[15px] font-medium text-[#B83300]">Read article →</span>
        </div>
      </a>
    </li>
  )
}

export function BlogPage() {
  React.useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <SiteShell>
      <section className="px-4 pb-24 pt-6 md:pt-10">
        <div className="mx-auto max-w-[1180px]">
          <p className="mb-3.5 text-[13px] font-medium tracking-[0.08em] text-[#B83300]">COMMUTTR BLOG</p>
          <h1 className="j max-w-[760px] text-[clamp(36px,4.4vw,56px)] leading-[1.06] tracking-[-0.045em]">
            News and milestones
          </h1>
          <p className="mt-5 max-w-[640px] text-[17px] leading-[1.6] text-[#665F5C]">
            Launches, recognition, programmes and events from the team building Commuttr, latest first.
          </p>

          <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ARTICLES_LATEST_FIRST.map((a, i) => (
              <ArticleCard key={a.slug} article={a} index={i} />
            ))}
          </ol>
        </div>
      </section>
    </SiteShell>
  )
}
