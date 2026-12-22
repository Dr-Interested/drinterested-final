import type { Metadata } from "next"
import Link from "next/link"
import { generateSeoMetadata } from "@/lib/seo-utils"
import PageBreadcrumb from "@/components/page-breadcrumb"
import SeoSchema from "@/components/seo-schema"
import { LEGAL_STATUS } from "@/lib/impact-stats"

const URL = "https://www.drinterested.org/editorial-standards"

export const metadata: Metadata = generateSeoMetadata({
  title: "Editorial Standards",
  description:
    "How Dr. Interested researches, writes, reviews and corrects its blog posts, guides and op eds: sourcing, AI use, independence from sponsors, and how to report an error.",
  url: URL,
  keywords: ["Dr. Interested editorial standards", "corrections policy", "publishing principles", "youth health journalism"],
})

const sections: { id: string; title: string; body: React.ReactNode }[] = [
  {
    id: "who",
    title: "Who publishes",
    body: (
      <>
        <p>
          Dr. Interested is a youth led global healthcare organization. Our publications team, made up of student
          writers and editors, publishes blog posts, how to guides, op eds and policy work at{" "}
          <Link href="/publications">drinterested.org/publications</Link>. {LEGAL_STATUS.short}
        </p>
        <p>
          Each post is credited to the person who wrote it. Guides written and checked by several people on the team
          are credited to the <strong>Dr. Interested Editorial Team</strong>. You can meet the team on our{" "}
          <Link href="/members">members page</Link>.
        </p>
      </>
    ),
  },
  {
    id: "audience",
    title: "Who we write for",
    body: (
      <p>
        We write for high school and university students who want to understand healthcare: careers in medicine,
        research, public health, law and policy, and the everyday health questions young people face. We keep
        language plain, explain jargon, and point readers to people and services that can help them in real life.
      </p>
    ),
  },
  {
    id: "sourcing",
    title: "How we research and source",
    body: (
      <>
        <p>
          Health facts come from public health agencies (such as the Public Health Agency of Canada, provincial health
          ministries and the World Health Organization), professional bodies, universities and peer reviewed research.
          Where a claim depends on a source, we link to it. We do not publish statistics we cannot trace.
        </p>
        <p>
          Our guides give general information. They are not medical, legal or financial advice, and every health
          guide tells readers to speak with a professional about their own situation.
        </p>
      </>
    ),
  },
  {
    id: "review",
    title: "Review before publishing",
    body: (
      <p>
        Every piece is read by at least one editor before it goes live, who checks facts, links and tone. Pieces that
        mention a program, event or partner are checked against our own records, such as the{" "}
        <Link href="/impact-report">impact report</Link>.
      </p>
    ),
  },
  {
    id: "ai",
    title: "Use of AI",
    body: (
      <p>
        We sometimes use AI tools to help research, outline or draft. A person on our team reviews and edits anything
        AI assisted before it is published, and AI is never credited as an author. Our full{" "}
        <Link href="/ai-policy">AI policy</Link> explains where and how we use it.
      </p>
    ),
  },
  {
    id: "independence",
    title: "Independence",
    body: (
      <p>
        Sponsors, partners and donors do not review, approve or shape what we publish. When a piece mentions an
        organization we work with, we say so. Opinions in op eds belong to their authors.
      </p>
    ),
  },
  {
    id: "corrections",
    title: "Corrections",
    body: (
      <p>
        If we get something wrong, we fix it. Send the link and what needs changing through our{" "}
        <Link href="/contact">contact page</Link> or to{" "}
        <a href="mailto:admin@drinterested.org">admin@drinterested.org</a>. We aim to reply within a week. Fixes that
        change the meaning of a piece are noted at the end of it with the date of the change.
      </p>
    ),
  },
  {
    id: "dates",
    title: "Dates and updates",
    body: (
      <p>
        Every piece shows the date it was published. Guides are published on a regular schedule, every few days, and
        are listed on our <Link href="/publications/blog">blog</Link>, our{" "}
        <a href="https://www.drinterested.org/rss.xml">RSS feed</a> and our newsletter.
      </p>
    ),
  },
]

export default function EditorialStandardsPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": URL,
    url: URL,
    name: "Editorial Standards | Dr. Interested",
    about: { "@id": "https://www.drinterested.org#organization" },
    publisher: { "@type": "Organization", "@id": "https://www.drinterested.org#organization", name: "Dr. Interested" },
  }

  return (
    <div>
      <SeoSchema id="editorial-schema" schema={schema} />
      <section className="bg-cream py-10 md:py-14">
        <div className="container max-w-3xl">
          <PageBreadcrumb
            items={[
              { name: "Home", href: "/" },
              { name: "Publications", href: "/publications" },
              { name: "Editorial Standards", href: "/editorial-standards" },
            ]}
          />
          <h1 className="font-display text-3xl font-semibold text-ink md:text-5xl">Editorial standards</h1>
          <p className="mt-4 text-lg text-ink/85">
            How we research, write, review and correct what we publish, so you can decide how much to trust it.
          </p>
          <nav aria-label="On this page" className="mt-6 flex flex-wrap gap-2 text-sm">
            {sections.map((s) => (
              <a key={s.id} href={`#${s.id}`} className="rounded-full bg-white px-3 py-1 text-ink ring-1 ring-ink/10 hover:ring-teal-deep/40">
                {s.title}
              </a>
            ))}
          </nav>
        </div>
      </section>
      <div className="container max-w-3xl py-10">
        <div className="blog-prose">
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-24">
              <h2>{s.title}</h2>
              {s.body}
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}
