/**
 * Licensing details for images Dr. Interested owns (event photos, our graphics, brand files).
 * The same terms are written into each file's EXIF, IPTC and XMP metadata by
 * scripts/images/tag-metadata.sh, and given to Google through ImageObject structured data so
 * Google Images can show the credit and a "Licensable" badge.
 */
export const SITE_URL = "https://www.drinterested.org"
export const IMAGE_LICENSE_URL = `${SITE_URL}/image-licensing`
export const IMAGE_LICENSE_EMAIL = "admin@drinterested.org"
export const IMAGE_CREDIT = "Dr. Interested (drinterested.org)"
export const IMAGE_COPYRIGHT =
  `© Dr. Interested (${SITE_URL}). All rights reserved. Commercial use requires a paid licence: ` +
  `email ${IMAGE_LICENSE_EMAIL}. Other use, including news and non commercial use, must credit ` +
  `Dr. Interested and link to ${SITE_URL}.`

const ORG_REF = { "@type": "Organization", "@id": `${SITE_URL}#organization`, name: "Dr. Interested", url: SITE_URL }

/** Our images live under these paths. Anything else (headshots, stock covers, partner logos) is not ours. */
const OWN_PREFIXES = [
  "/media/",
  "/medexplore-2026/gallery/",
  "/medexplore-2026/MedExplore2026.png",
  "/medexplore-2026/medexplore-2026-og.jpg",
  "/policy/pages/",
  "/brand/icon.png",
  "/brand/logo-",
  "/og-2026.jpg",
  "/impact-report-2026",
  "/psychimage",
  "/psychimg",
]

export function isOwnImage(src: string): boolean {
  let path = src
  if (!src.startsWith("/")) {
    // Absolute URL: only our own host counts.
    try {
      const u = new URL(src)
      if (u.host !== new URL(SITE_URL).host) return false
      path = u.pathname
    } catch {
      return false
    }
  }
  return OWN_PREFIXES.some((p) => path.startsWith(p))
}

const absolute = (src: string) => (src.startsWith("http") ? src : `${SITE_URL}${src}`)

/**
 * ImageObject for structured data. Images we own carry the licence, credit and copyright
 * fields Google uses for image licensing; other images are returned as a plain URL.
 */
export function licensedImage(src: string, caption?: string): string | Record<string, unknown> {
  const url = absolute(src)
  if (!isOwnImage(src)) return url
  return {
    "@type": "ImageObject",
    contentUrl: url,
    url,
    ...(caption ? { caption, name: caption } : {}),
    license: IMAGE_LICENSE_URL,
    acquireLicensePage: IMAGE_LICENSE_URL,
    creditText: IMAGE_CREDIT,
    copyrightNotice: IMAGE_COPYRIGHT,
    copyrightHolder: ORG_REF,
    creator: ORG_REF,
  }
}
