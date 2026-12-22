import Link from "next/link"
import ReactMarkdown from "react-markdown"
import { ArrowRight, Calendar, Clock, MessageCircle, Sparkles } from "lucide-react"
import Image from "@/components/site/img"
import PageBreadcrumb from "@/components/page-breadcrumb"
import SeoSchema from "@/components/seo-schema"
import NewsletterForm from "@/components/newsletter-form"
import ScrollToTop from "@/components/scroll-to-top"
import GoogleNewsRrm, { RRM_PRODUCT_ID } from "@/components/google-news-rrm"
import {
  EDITORIAL_AUTHOR,
  SITE,
  absoluteImage,
  articleUrl,
  displayDate,
  isScheduledSlug,
  publishedAt,
  readingTime,
  relatedArticles,
  wordCount,
  type Article,
} from "@/lib/articles"

const DISCORD = "https://discord.gg/pzbGRgsGXY"

/** Internal links stay in the app (client navigation); outside links open in a new tab. */
function MdLink({ href = "", children }: { href?: string; children?: React.ReactNode }) {
  // A link to a guide that is still scheduled reads as plain text until that guide is live.
  const guide = href.match(/^\/publications\/([^/?#]+)$/)
  if (guide && isScheduledSlug(guide[1])) return <>{children}</>
  if (href.startsWith("/")) return <Link href={href}>{children}</Link>
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

export default function ArticleView({ article }: { article: Article }) {
  const url = articleUrl(article)
  const iso = publishedAt(article).toISOString()
  const related = relatedArticles(article)

  // NewsArticle is what Google recommends for news and Top Stories eligibility. The FAQ block
  // mirrors the questions answered at the end of the article, and `speakable` points voice and
  // AI assistants at the summary.
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "NewsArticle",
        "@id": `${url}#article`,
        headline: article.title,
        description: article.description,
        image: [absoluteImage(article.cover.src)],
        datePublished: iso,
        dateModified: iso,
        inLanguage: "en-CA",
        articleSection: article.topic,
        keywords: article.keywords.join(", "),
        wordCount: wordCount(article),
        isAccessibleForFree: true,
        isPartOf: { "@type": ["CreativeWork", "Product"], name: "Dr. Interested", productID: RRM_PRODUCT_ID },
        url,
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        author: {
          "@type": "Organization",
          name: EDITORIAL_AUTHOR.name,
          url: `${SITE}/editorial-standards`,
        },
        publisher: {
          "@type": "Organization",
          "@id": `${SITE}#organization`,
          name: "Dr. Interested",
          url: SITE,
          logo: { "@type": "ImageObject", url: `${SITE}/android-chrome-512x512.png`, width: 512, height: 512 },
          publishingPrinciples: `${SITE}/editorial-standards`,
        },
        speakable: { "@type": "SpeakableSpecification", cssSelector: ["#article-summary"] },
        audience: { "@type": "Audience", audienceType: "High school and university students" },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: article.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  }

  return (
    <article>
      <ScrollToTop />
      <SeoSchema id="article-schema" schema={schema} />
      <GoogleNewsRrm />

      <header className="bg-cream py-8 md:py-12">
        <div className="container max-w-3xl">
          <PageBreadcrumb
            items={[
              { name: "Home", href: "/" },
              { name: "Publications", href: "/publications" },
              { name: "Blog", href: "/publications/blog" },
              { name: article.title, href: `/publications/${article.slug}` },
            ]}
          />
          <div className="mb-3 flex flex-wrap items-center gap-2 text-xs font-medium">
            <span className="rounded-full bg-ink/10 px-3 py-1 text-ink">How to guide</span>
            <span className="rounded-full bg-ink/10 px-3 py-1 text-ink">{article.topic}</span>
          </div>
          <h1 className="font-display text-3xl font-semibold leading-tight text-ink md:text-5xl">{article.title}</h1>
          <p className="mt-4 text-lg text-ink/85">{article.description}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-ink/10 pt-4 text-sm text-ink/85">
            <span>
              By{" "}
              <Link href="/editorial-standards" className="font-semibold text-ink underline decoration-teal-deep/40 underline-offset-4">
                {EDITORIAL_AUTHOR.name}
              </Link>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <time dateTime={iso}>{displayDate(article)}</time>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4" aria-hidden="true" />
              {readingTime(article)}
            </span>
          </div>
        </div>
      </header>

      <div className="container max-w-3xl">
        <figure className="relative -mt-2 aspect-[16/9] overflow-hidden rounded-2xl bg-cream md:mt-6">
          <Image src={article.cover.src} alt={article.cover.alt} fill sizes="(max-width: 768px) 100vw, 768px" className="object-cover" loading="eager" />
        </figure>

        <section id="article-summary" aria-labelledby="summary-title" className="mt-8 rounded-2xl border border-teal-deep/20 bg-teal-deep/5 p-5 md:p-6">
          <h2 id="summary-title" className="flex items-center gap-2 font-display text-lg font-semibold text-ink">
            <Sparkles className="h-5 w-5 text-teal-deep" aria-hidden="true" />
            The short version
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-ink/90">
            {article.takeaways.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>

        <div className="blog-prose py-10">
          <ReactMarkdown components={{ a: MdLink }}>{article.body}</ReactMarkdown>
        </div>

        <section aria-labelledby="faq-title" className="border-t border-ink/10 py-10">
          <h2 id="faq-title" className="font-display text-2xl font-semibold text-ink">
            Questions people ask
          </h2>
          <div className="mt-5 divide-y divide-ink/10">
            {article.faq.map((f) => (
              <details key={f.q} className="group py-4">
                <summary className="cursor-pointer list-none font-semibold text-ink marker:hidden">
                  <span className="mr-2 text-teal-deep group-open:rotate-90 inline-block transition-transform" aria-hidden="true">
                    ›
                  </span>
                  {f.q}
                </summary>
                <p className="mt-2 pl-5 text-ink/90">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <aside className="mb-10 rounded-2xl bg-cream p-5 text-sm text-ink/90 md:p-6">
          <p>
            This guide is general information for students, not medical, legal or financial advice. If something
            here affects your health, talk to a doctor, nurse, pharmacist or another professional you trust. If you
            are in crisis in Canada, call or text <strong>9-8-8</strong> at any time. Read our{" "}
            <Link href="/editorial-standards" className="underline">
              editorial standards
            </Link>{" "}
            and{" "}
            <Link href="/ai-policy" className="underline">
              AI policy
            </Link>
            , or{" "}
            <Link href="/contact" className="underline">
              tell us about a correction
            </Link>
            .
          </p>
        </aside>

        <section className="mb-12 grid gap-4 rounded-2xl bg-ink p-6 text-white md:grid-cols-[1fr_auto] md:items-center md:p-8">
          <div>
            <h2 className="font-display text-xl font-semibold">Want to talk it through with someone?</h2>
            <p className="mt-1 text-sm text-white/85">
              Book an Office Hours chat with a Dr. Interested mentor, or ask the community on Discord.
            </p>
          </div>
          <a
            href={DISCORD}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#405862] hover:bg-cream"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Join our Discord
          </a>
        </section>

        {related.length > 0 && (
          <section aria-labelledby="related-title" className="mb-14">
            <h2 id="related-title" className="font-display text-2xl font-semibold text-ink">
              Keep reading
            </h2>
            <ul className="mt-4 grid gap-4 sm:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/publications/${r.slug}`} className="group block overflow-hidden rounded-2xl ring-1 ring-ink/10 hover:ring-teal-deep/40">
                    <div className="relative aspect-[16/10] bg-cream">
                      <Image src={r.cover.src} alt="" fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover" />
                    </div>
                    <div className="p-4">
                      <p className="text-xs text-ink/85">{r.topic}</p>
                      <p className="mt-1 font-semibold leading-snug text-ink group-hover:underline">{r.title}</p>
                      <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-teal-deep">
                        Read <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      <section className="bg-ink py-12 text-white">
        <div className="container max-w-2xl text-center">
          <h2 className="font-display text-2xl font-semibold">New guides every few days</h2>
          <p className="mt-2 text-sm text-white/85">Get them in our newsletter, along with events and opportunities.</p>
          <div className="mt-6">
            <NewsletterForm darkMode={true} showFirstName={false} compact={true} />
          </div>
        </div>
      </section>
    </article>
  )
}
