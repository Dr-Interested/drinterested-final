/**
 * Long form "how to" articles that live in the codebase instead of the Supabase CMS.
 * Each one has a publish date and stays hidden everywhere (listing pages, its own URL,
 * RSS, sitemaps, the Google News sitemap, llms.txt) until that date arrives.
 */
export type Article = {
  slug: string
  title: string
  /** One or two sentences, used as the meta description and card excerpt. */
  description: string
  /** Publish day in Toronto time, YYYY-MM-DD. The article goes live at 9:00 ET that day. */
  date: string
  topic: string
  keywords: string[]
  cover: { src: string; alt: string }
  /** Answer first summary shown in a box at the top (and read by AI search). */
  takeaways: string[]
  /** Markdown body. Internal links use site paths like /events. */
  body: string
  faq: { q: string; a: string }[]
}
