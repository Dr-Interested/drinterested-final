import type { Article } from "@/data/articles/types"
import { ARTICLES_1 } from "@/data/articles/batch-1"
import { ARTICLES_2 } from "@/data/articles/batch-2"
import { ARTICLES_3 } from "@/data/articles/batch-3"
import { ARTICLES_4 } from "@/data/articles/batch-4"

export type { Article }

export const SITE = "https://www.drinterested.org"

/** Every article, published or scheduled. Use liveArticles() for anything public. */
export const ALL_ARTICLES: Article[] = [...ARTICLES_1, ...ARTICLES_2, ...ARTICLES_3, ...ARTICLES_4]

/** Byline for the code based articles: written and reviewed by our publications team. */
export const EDITORIAL_AUTHOR = {
  name: "Dr. Interested Editorial Team",
  image: "/circle-logo.png",
  bio: "Guides written and checked by the Dr. Interested publications team for students exploring healthcare. Read how we work in our editorial standards.",
}

/**
 * When an article goes live: 9:00 in Toronto on its date. Every date in the schedule falls
 * between December and February, when Toronto is on Eastern Standard Time (UTC-5); dates
 * between mid March and early November get the daylight offset (UTC-4).
 */
export function publishedAt(a: Article): Date {
  const month = Number(a.date.slice(5, 7))
  const offset = month >= 4 && month <= 10 ? "-04:00" : "-05:00"
  return new Date(`${a.date}T09:00:00${offset}`)
}

export function isLive(a: Article, now: Date = new Date()): boolean {
  return publishedAt(a).getTime() <= now.getTime()
}

/** Published articles, newest first. */
export function liveArticles(now: Date = new Date()): Article[] {
  return ALL_ARTICLES.filter((a) => isLive(a, now)).sort((x, y) => publishedAt(y).getTime() - publishedAt(x).getTime())
}

/** The article for a slug, but only once it is live. Scheduled slugs return undefined. */
export function getLiveArticle(slug: string, now: Date = new Date()): Article | undefined {
  const a = ALL_ARTICLES.find((x) => x.slug === slug)
  return a && isLive(a, now) ? a : undefined
}

/** True for a scheduled (not yet live) article, so its URL can 404 instead of hitting the CMS. */
export function isScheduledSlug(slug: string, now: Date = new Date()): boolean {
  const a = ALL_ARTICLES.find((x) => x.slug === slug)
  return Boolean(a && !isLive(a, now))
}

export function wordCount(a: Article): number {
  const text = [a.body, ...a.takeaways, ...a.faq.map((f) => `${f.q} ${f.a}`)].join(" ")
  return text.split(/\s+/).filter(Boolean).length
}

export function readingTime(a: Article): string {
  return `${Math.max(1, Math.round(wordCount(a) / 220))} min read`
}

export function articleUrl(a: Article): string {
  return `${SITE}/publications/${a.slug}`
}

export function absoluteImage(src: string): string {
  return src.startsWith("http") ? src : `${SITE}${src}`
}

/** "December 22, 2026" */
export function displayDate(a: Article): string {
  return publishedAt(a).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "America/Toronto",
  })
}

/** Other live articles to read next: same topic first, then the newest. */
export function relatedArticles(a: Article, count = 3, now: Date = new Date()): Article[] {
  const others = liveArticles(now).filter((x) => x.slug !== a.slug)
  const same = others.filter((x) => x.topic === a.topic)
  const rest = others.filter((x) => x.topic !== a.topic)
  return [...same, ...rest].slice(0, count)
}

/** Plain text of the markdown body, for feeds and llms-full.txt. */
export function plainText(markdown: string): string {
  return markdown
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1")
    .replace(/[*_`>#]/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
}
