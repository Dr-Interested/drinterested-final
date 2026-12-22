import { supabase } from "@/lib/supabase-client"
import { articleUrl, liveArticles, publishedAt } from "@/lib/articles"

/**
 * Google News sitemap: https://developers.google.com/search/docs/crawling-indexing/sitemaps/news-sitemap
 * Google only wants articles published in the last two days here (older ones stay in the
 * normal sitemap), so this lists our how to guides and CMS blog posts and op eds from the
 * last 48 hours. Scheduled guides appear once their publish date arrives.
 */
export const revalidate = 1800

const SITE = "https://www.drinterested.org"
const TWO_DAYS = 2 * 24 * 60 * 60 * 1000

function esc(s: string): string {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")
}

type Entry = { loc: string; title: string; date: Date; keywords?: string }

export async function GET() {
  const now = Date.now()
  const recent = (d: Date) => now - d.getTime() <= TWO_DAYS && d.getTime() <= now

  const entries: Entry[] = liveArticles()
    .filter((a) => recent(publishedAt(a)))
    .map((a) => ({ loc: articleUrl(a), title: a.title, date: publishedAt(a), keywords: a.keywords.slice(0, 5).join(", ") }))

  const since = new Date(now - TWO_DAYS).toISOString()
  const { data: posts } = await supabase
    .from("blogs")
    .select("slug, title, created_at, content_type, topic")
    .in("content_type", ["blog", "op-ed"])
    .gte("created_at", since)

  for (const p of posts || []) {
    const d = new Date(p.created_at)
    if (!p.slug || !p.title || !recent(d)) continue
    entries.push({ loc: `${SITE}/publications/${p.slug}`, title: p.title, date: d, keywords: p.topic || undefined })
  }

  const urls = entries
    .sort((a, b) => b.date.getTime() - a.date.getTime())
    .map(
      (e) => `  <url>
    <loc>${esc(e.loc)}</loc>
    <news:news>
      <news:publication>
        <news:name>Dr. Interested</news:name>
        <news:language>en</news:language>
      </news:publication>
      <news:publication_date>${e.date.toISOString()}</news:publication_date>
      <news:title>${esc(e.title)}</news:title>${e.keywords ? `\n      <news:keywords>${esc(e.keywords)}</news:keywords>` : ""}
    </news:news>
  </url>`,
    )
    .join("\n")

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${urls}
</urlset>`

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=1800, s-maxage=1800",
    },
  })
}
