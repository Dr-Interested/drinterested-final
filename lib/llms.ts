import { ALL_TIME, HEALTHCARE_DEFINITION, IMPACT_REPORT_2026, LEGAL_STATUS, ORG_ONE_LINER, PILLARS, TAGLINE, YEAR_2026 } from "@/lib/impact-stats"
import { RECAPS } from "@/data/recaps"
import { articleUrl, displayDate, liveArticles, plainText, type Article } from "@/lib/articles"

const SITE = "https://www.drinterested.org"

/**
 * llms.txt (https://llmstxt.org): a plain Markdown map of the site for AI assistants and
 * answer engines, with the facts we most want them to get right.
 */
export function llmsIndex(): string {
  const guides = liveArticles()
  return `# Dr. Interested

> ${ORG_ONE_LINER} ${TAGLINE}.

${HEALTHCARE_DEFINITION}

${LEGAL_STATUS.short}

## Key facts (from the ${IMPACT_REPORT_2026.title}, figures as of ${IMPACT_REPORT_2026.asOf})

- Youth impacted across 2025 and 2026: ${ALL_TIME.youthImpacted} (${YEAR_2026.youthImpacted} in 2026)
- Members: ${ALL_TIME.members} in ${ALL_TIME.countries} countries and territories
- Youth executives (all volunteers, no paid staff): ${ALL_TIME.executives}
- Volunteer hours: ${ALL_TIME.volunteerHours}
- Events run: ${ALL_TIME.events}
- Funding raised: $60K+ CAD across 2025 and 2026
- Founder: Adil Mukhi (https://www.wikidata.org/wiki/Q142268312)
- Wikidata: https://www.wikidata.org/wiki/Q142268592
- Listed as a civil society organization with the UN ECOSOC

## Three pillars

${PILLARS.map((p) => `- ${p.name}: ${p.description}`).join("\n")}

## Main pages

- [Home](${SITE}/): who we are and what we do
- [Our Work](${SITE}/our-work): programs, initiatives and partners
- [Events](${SITE}/events): upcoming events and recaps of past ones
- [Publications](${SITE}/publications): blog posts, how to guides, op eds and policy work
- [Impact Report 2026](${SITE}/impact-report): our numbers and stories, with the PDF at ${IMPACT_REPORT_2026.url}
- [In the Media](${SITE}/our-work/in-the-media): press coverage
- [Members](${SITE}/members): the team
- [Join](${SITE}/members/apply): volunteer with us
- [Contact](${SITE}/contact): general, media and partnership contact
- [Sponsorships](${SITE}/sponsorships): supporting our work
- [Editorial Standards](${SITE}/editorial-standards): how we research, review and correct what we publish
- [AI Policy](${SITE}/ai-policy)

## Event recaps

${RECAPS.map((r) => `- [${r.title}](${SITE}/events/${r.slug})`).join("\n")}

## How to guides for students

${guides.length ? guides.map((a) => `- [${a.title}](${articleUrl(a)}): ${a.description}`).join("\n") : "- New guides are published every few days."}

## Optional

- [Full text of our guides](${SITE}/llms-full.txt)
- [RSS feed](${SITE}/rss.xml)
- [Sitemap](${SITE}/sitemap.xml)
`
}

function articleText(a: Article): string {
  return `# ${a.title}

URL: ${articleUrl(a)}
Published: ${displayDate(a)} by the Dr. Interested Editorial Team
Topic: ${a.topic}

${a.description}

## The short version

${a.takeaways.map((t) => `- ${t}`).join("\n")}

${plainText(a.body)}

## Questions people ask

${a.faq.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}
`
}

/** Every live guide in full, for assistants that want the whole text in one fetch. */
export function llmsFull(): string {
  return `${llmsIndex()}

---

${liveArticles().map(articleText).join("\n---\n\n")}`
}
