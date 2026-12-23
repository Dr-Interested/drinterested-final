import type { MetadataRoute } from "next"
import { supabase } from "@/lib/supabase-client"
import { blogTopics } from "@/data/blog"
import { getAllMembersCombined } from "@/lib/members-data"
import galleryManifest from "@/public/medexplore-2026/gallery-manifest.json"
import documentManifest from "@/public/medexplore-2026/letters-manifest.json"
import { POLICY_SUBMISSIONS } from "@/data/policy-submissions"
import { getEpisodesByCategory } from "@/lib/episodes"
import { IMPACT_REPORT_2025, IMPACT_REPORT_2026 } from "@/lib/impact-stats"
import { RECAPS } from "@/data/recaps"
import { absoluteImage, liveArticles, publishedAt } from "@/lib/articles"

// Rebuilt at most hourly, so a scheduled article joins the sitemap on its publish date.
export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://www.drinterested.org"
  const currentDate = new Date()

  // Sitemap/RSS image URLs must be absolute — several curated data entries store a
  // site-relative path (e.g. "/11.png") rather than a full URL.
  const absoluteUrl = (path: string) => (path.startsWith("http") ? path : `${baseUrl}${path.startsWith("/") ? "" : "/"}${path}`)

  // Next.js does NOT XML-escape the text inside <video:title> / <video:description>, so an
  // "&" in an episode title ("Tips, Tricks & Being Yourself") produces an invalid sitemap
  // that Search Console rejects with a parsing error. Escape these fields ourselves.
  const xmlEscape = (s: string) =>
    s
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&apos;")

  // Every MedExplore 2026 (MedX 2026) recap photo, letter, and certificate — indexed as an
  // image sitemap entry on the canonical /medx-2026 URL so each one is eligible for Google Images.
  const medExploreGalleryImages = Object.values(
    galleryManifest as Record<string, { file: string }[]>,
  ).flatMap((entries) => entries.map((e) => `${baseUrl}${e.file}`))
  const medExploreDocumentImages = (documentManifest as { image: string }[]).map((d) => `${baseUrl}${d.image}`)
  const medExplorePages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/medx-2026`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [
        `${baseUrl}/medexplore-2026/MedExplore2026.png`,
        ...medExploreGalleryImages,
        ...medExploreDocumentImages,
      ],
    },
  ]

  const mainPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/our-work`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/members/apply`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/members`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/events`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    // Note: /blog and /blog/[slug] intentionally omitted — they 301-redirect to /publications
    // and /publications/[slug]. Listing a redirecting URL in the sitemap wastes crawl budget
    // and shows up as a "Page with redirect" issue in Search Console.
    {
      url: `${baseUrl}/publications`,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 1.0,
    },
  ]

  // Only URLs on www.drinterested.org belong here: search engines ignore sitemap entries for
  // other hosts (impact., news. and chess.drinterested.org each publish their own sitemap).
  // The 2026 report (HTML page + PDF) carries a higher priority and a fresh lastmod so search
  // engines treat it as the current report; the 2025 PDF stays listed at a low priority.
  const impactReportPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/impact-report`,
      lastModified: new Date(IMPACT_REPORT_2026.published),
      changeFrequency: "monthly",
      priority: 1.0,
      images: [`${baseUrl}${IMPACT_REPORT_2026.cover}`],
    },
    {
      url: IMPACT_REPORT_2026.url,
      lastModified: new Date(IMPACT_REPORT_2026.published),
      changeFrequency: "yearly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/our-work/in-the-media`,
      lastModified: new Date(IMPACT_REPORT_2026.published),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}${IMPACT_REPORT_2025.path}`,
      lastModified: new Date("2025-12-01"),
      changeFrequency: "never",
      priority: 0.3,
    },
  ]

  const recapPages: MetadataRoute.Sitemap = RECAPS.map((r) => ({
    url: `${baseUrl}/events/${r.slug}`,
    lastModified: new Date(IMPACT_REPORT_2026.published),
    changeFrequency: "yearly" as const,
    priority: 0.7,
    images: Array.from(new Set([r.cover.src, ...r.gallery.map((g) => g.src)])).map(absoluteUrl),
  }))

  const otherPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/links`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/sponsorships`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/events/internship-recap`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/events/webinar-series-recap`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/events/psychology-conference`,
      lastModified: currentDate,
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/certificate`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: currentDate,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/ai-policy`,
      lastModified: currentDate,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/safeguarding-policy`,
      lastModified: currentDate,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/media-consent`,
      lastModified: currentDate,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    // /volunteer-agreement intentionally omitted — portal-only, noindexed.
    {
      url: `${baseUrl}/editorial-standards`,
      lastModified: currentDate,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/image-licensing`,
      lastModified: currentDate,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: currentDate,
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ]

  // Fetch blogs — slug/created_at for the URL, cover_image so every post's image is
  // indexable via the sitemap's image extension (Google Images eligibility).
  const { data: blogs } = await supabase.from('blogs').select('slug, created_at, cover_image, title')

  // Blog topic pages — derived from static slugs (guaranteed to match actual routes)
  const blogTopicPages: MetadataRoute.Sitemap = blogTopics.map((topic) => ({
    url: `${baseUrl}/blog/topic/${topic.slug}`,
    lastModified: currentDate,
    changeFrequency: "weekly" as const,
    priority: 0.65,
    images: topic.image ? [`${baseUrl}${topic.image}`] : undefined,
  }))

  const guidePages: MetadataRoute.Sitemap = liveArticles().map((a) => ({
    url: `${baseUrl}/publications/${a.slug}`,
    lastModified: publishedAt(a),
    changeFrequency: "monthly" as const,
    priority: 0.7,
    images: [absoluteImage(a.cover.src)],
  }))

  const blogPostPages: MetadataRoute.Sitemap = (blogs || []).map((post) => {
    const coverImage = post.cover_image
      ? post.cover_image.startsWith("http")
        ? post.cover_image
        : `${baseUrl}${post.cover_image.startsWith("/") ? "" : "/"}${post.cover_image}`
      : undefined
    return {
      url: `${baseUrl}/publications/${post.slug}`,
      lastModified: new Date(post.created_at),
      changeFrequency: "monthly" as const,
      priority: 0.6,
      images: coverImage ? [coverImage] : undefined,
    }
  })

  // Admin-announced webinars that are NOT part of the episode archive below (no slug set —
  // the registration-flow "upcoming webinar" use case, keyed by UUID at /watch/<uuid>).
  // Excluding slugged rows here avoids listing the same row twice under two different URLs.
  const { data: dbWebinars } = await supabase
    .from('webinars')
    .select('id, created_at')
    .is('slug', null)

  // Resolve the actual video source from a stored URL. Google rejects a video entry whose
  // player_loc/content_loc just points back at the HTML page (the <loc>), so we need either
  // a real player URL (YouTube embed) or raw media bytes (a hosted .mp4). A playlist link,
  // an empty value, or anything else we can't resolve => no video entry for that page.
  const YT_ID = /(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([A-Za-z0-9_-]{11})/
  const videoSource = (rawUrl?: string | null): { player_loc: string } | { content_loc: string } | null => {
    if (!rawUrl) return null
    const yt = YT_ID.exec(rawUrl)
    if (yt) return { player_loc: `https://www.youtube.com/embed/${yt[1]}` }
    if (/\.(mp4|webm|m4v|mov)(\?|$)/i.test(rawUrl)) return { content_loc: rawUrl }
    return null
  }

  // Google video sitemap entry — thumbnail_loc + description are required, plus a real
  // player_loc or content_loc (see videoSource above). Returns undefined when we can't
  // resolve a genuine video source, so no bad entry is emitted.
  const toVideo = (
    item: {
      title?: string | null
      description?: string | null
      thumbnailPath?: string | null
      image?: string | null
      date?: string | null
      youtubeUrl?: string | null
      video_url?: string | null
    },
  ) => {
    const thumb = item.thumbnailPath || item.image
    const source = videoSource(item.youtubeUrl || item.video_url)
    if (!item.title || !thumb || !source) return undefined
    const published = item.date ? new Date(item.date) : null
    return [
      {
        title: xmlEscape(item.title),
        thumbnail_loc: absoluteUrl(thumb),
        description: xmlEscape((item.description || item.title).slice(0, 2048)),
        ...source,
        ...(published && !isNaN(published.getTime())
          ? { publication_date: published.toISOString() }
          : {}),
      },
    ]
  }

  // These UUID-keyed rows are the "no slug yet" case and frequently duplicate a slugged
  // archive row below (same episode, two URLs). Keep them as plain page entries only — the
  // video sitemap data is declared once, on the canonical /watch/<slug> URL.
  const dbWatchPages: MetadataRoute.Sitemap = (dbWebinars || []).map((webinar) => ({
    url: `${baseUrl}/watch/${webinar.id}`,
    lastModified: new Date(webinar.created_at),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }))

  // Episode archive — Dr. Interested Webinar Series, Code Blue Planet 2026, and the Dr.
  // Interested Podcast — admin-managed in Supabase (see lib/episodes.ts), each entry's
  // thumbnail listed as that page's sitemap image (Google Images eligibility).
  const [archiveWebinars, archivePodcasts] = await Promise.all([
    getEpisodesByCategory("webinar"),
    getEpisodesByCategory("podcast"),
  ])
  const curatedWatchPages: MetadataRoute.Sitemap = archiveWebinars.map((w) => ({
    url: `${baseUrl}/watch/${w.slug}`,
    lastModified: currentDate,
    changeFrequency: "yearly" as const,
    priority: 0.6,
    images: [absoluteUrl(w.thumbnailPath)],
    videos: toVideo(w),
  }))
  const listenPages: MetadataRoute.Sitemap = archivePodcasts.map((p) => ({
    url: `${baseUrl}/listen/${p.slug}`,
    lastModified: currentDate,
    changeFrequency: "yearly" as const,
    priority: 0.6,
    images: [absoluteUrl(p.thumbnailPath)],
    videos: toVideo(p),
  }))

  // Dedupe by URL — duplicate Supabase webinar rows (and slug-less completed rows that also
  // surface as /watch/<uuid>) otherwise list the same page, and the same video, twice.
  // Prefer whichever entry actually carries video data.
  const watchListenByUrl = new Map<string, MetadataRoute.Sitemap[number]>()
  for (const entry of [...dbWatchPages, ...curatedWatchPages, ...listenPages]) {
    const existing = watchListenByUrl.get(entry.url)
    if (!existing || (!existing.videos && entry.videos)) watchListenByUrl.set(entry.url, entry)
  }
  const watchPages = [...watchListenByUrl.values()]

  const publicationsCategoryPages: MetadataRoute.Sitemap = [
    "webinars", "podcasts", "blog", "op-eds", "policy",
  ].map((category) => ({
    url: `${baseUrl}/publications/${category}`,
    lastModified: currentDate,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }))

  // Fetch all members from database using helper. Each member's headshot is listed as that
  // page's sitemap image — pairs the photo with the page whose <h1>/alt text carries their name,
  // which is what makes an image (not just the page) eligible for Google Images.
  const members = await getAllMembersCombined()
  const teamPages: MetadataRoute.Sitemap = members.map((member) => ({
    url: `${baseUrl}/team/${member.slug}`,
    lastModified: currentDate,
    changeFrequency: "monthly" as const,
    priority: 0.7,
    images: [member.image.startsWith("http") ? member.image : `${baseUrl}${member.image}`],
  }))

  // Policy submissions (e.g. UN/OHCHR filings) — each page's rendered PDF pages listed as
  // sitemap images too, same reasoning as the MedExplore image sitemap entries above.
  const policyPages: MetadataRoute.Sitemap = POLICY_SUBMISSIONS.map((submission) => ({
    url: `${baseUrl}/publications/policy/${submission.slug}`,
    lastModified: new Date(submission.isoDate),
    changeFrequency: "yearly",
    priority: 0.8,
    images: submission.documents.flatMap((doc) => doc.pages.map((p) => `${baseUrl}${p.file}`)),
  }))

  return [
    ...mainPages,
    ...medExplorePages,
    ...policyPages,
    ...impactReportPages,
    ...recapPages,
    ...otherPages,
    ...publicationsCategoryPages,
    ...watchPages,
    ...blogTopicPages,
    ...guidePages,
    ...blogPostPages,
    ...teamPages,
  ]
}
