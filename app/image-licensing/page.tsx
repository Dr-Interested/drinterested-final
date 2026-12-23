import type { Metadata } from "next"
import Link from "next/link"
import { generateSeoMetadata } from "@/lib/seo-utils"
import PageBreadcrumb from "@/components/page-breadcrumb"
import SeoSchema from "@/components/seo-schema"
import { IMAGE_CREDIT, IMAGE_LICENSE_EMAIL, IMAGE_LICENSE_URL, SITE_URL } from "@/lib/image-license"

export const metadata: Metadata = generateSeoMetadata({
  title: "Image Licensing and Credit",
  description:
    "How to use Dr. Interested photos and graphics: commercial use needs a paid licence, and news, educational and non commercial use must credit Dr. Interested and link to drinterested.org.",
  url: IMAGE_LICENSE_URL,
  keywords: ["Dr. Interested images", "image licensing", "photo credit", "press photos", "media use"],
})

const sections: { id: string; title: string; body: React.ReactNode }[] = [
  {
    id: "ownership",
    title: "Which images this covers",
    body: (
      <>
        <p>
          Dr. Interested owns the copyright in its event photos and videos, the graphics, posters, thumbnails and
          certificates our team designs, our logos and our merchandise images. These images carry our copyright,
          credit and licensing details in their metadata.
        </p>
        <p>
          Some images on our site belong to other people, such as member headshots, partner and sponsor logos, letters
          from public officials and some stock photos used on blog covers. We cannot license those. Please ask their
          owners directly.
        </p>
      </>
    ),
  },
  {
    id: "commercial",
    title: "Commercial use needs a paid licence",
    body: (
      <>
        <p>
          Commercial use means using an image to sell, advertise or promote a product, service or organization, or in
          anything you are paid for or sponsored to make. It also includes reselling or redistributing our images and
          using them to train AI models.
        </p>
        <p>
          Commercial use needs our written permission and a paid licence before you use the image. Email{" "}
          <a href={`mailto:${IMAGE_LICENSE_EMAIL}?subject=Image%20licence%20request`}>{IMAGE_LICENSE_EMAIL}</a> with
          the image link, how and where you plan to use it, and for how long. We will reply with terms and a price.
        </p>
      </>
    ),
  },
  {
    id: "credit",
    title: "Other use must credit us and link to our site",
    body: (
      <>
        <p>
          News reporting, commentary, school and university work, research and other non commercial use is allowed
          as long as you:
        </p>
        <ul>
          <li>
            show a visible credit next to the image: <strong>Photo: {IMAGE_CREDIT}</strong> (or &ldquo;Graphic:&rdquo;
            for a graphic), and
          </li>
          <li>
            link to <a href={SITE_URL}>{SITE_URL.replace("https://", "")}</a> wherever the image appears online.
          </li>
        </ul>
        <p>
          Please do not crop out our logo or watermark, change an image in a way that changes its meaning, or use it
          to suggest that Dr. Interested or anyone pictured endorses you.
        </p>
      </>
    ),
  },
  {
    id: "people",
    title: "People in our photos",
    body: (
      <p>
        Many of our photos show students and guests at our events. Do not use them in a way that could embarrass,
        mislead about or put at risk anyone pictured. If you are in one of our photos and want it removed, see our{" "}
        <Link href="/media-consent">media consent page</Link> or email us.
      </p>
    ),
  },
  {
    id: "press",
    title: "Press and high resolution files",
    body: (
      <p>
        Journalists can find our logo, impact report and media coverage on our <Link href="/contact">contact page</Link>{" "}
        and <Link href="/our-work/in-the-media">In the Media</Link> page. For high resolution photos from a specific
        event, email <a href={`mailto:${IMAGE_LICENSE_EMAIL}`}>{IMAGE_LICENSE_EMAIL}</a>.
      </p>
    ),
  },
]

export default function ImageLicensingPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": IMAGE_LICENSE_URL,
    url: IMAGE_LICENSE_URL,
    name: "Image Licensing and Credit | Dr. Interested",
    about: { "@id": `${SITE_URL}#organization` },
    publisher: { "@type": "Organization", "@id": `${SITE_URL}#organization`, name: "Dr. Interested" },
  }

  return (
    <div>
      <SeoSchema id="image-licensing-schema" schema={schema} />
      <section className="bg-cream py-10 md:py-14">
        <div className="container max-w-3xl">
          <PageBreadcrumb
            items={[
              { name: "Home", href: "/" },
              { name: "Image Licensing", href: "/image-licensing" },
            ]}
          />
          <h1 className="font-display text-3xl font-semibold text-ink md:text-5xl">Image licensing and credit</h1>
          <p className="mt-4 text-lg text-ink/85">
            Want to use one of our photos or graphics? Commercial use needs a paid licence. Anything else needs a
            credit and a link back to us.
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
