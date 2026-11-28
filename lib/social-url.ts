/**
 * Members type their socials by hand in the portal, so a value can be a full link, a bare
 * domain ("linkedin.com/in/jane"), an Instagram handle ("@jane"), an email ("mailto:..."),
 * or filler like "N/A". Google rejects anything in schema.org `sameAs` that is not a real
 * http(s) profile URL, so this turns what it can into one and drops the rest.
 */
export function toProfileUrl(kind: string, raw: unknown): string | null {
  if (typeof raw !== "string") return null
  let v = raw.trim()
  if (!v || /^(mailto:|tel:)/i.test(v) || (v.includes("@") && !v.startsWith("@") && !/^https?:\/\//i.test(v))) return null

  // Instagram handles: "@jane" or "jane"
  if (kind === "instagram" && /^@?[A-Za-z0-9._]{1,30}$/.test(v)) {
    v = `https://www.instagram.com/${v.replace(/^@/, "")}/`
  } else if (!/^https?:\/\//i.test(v)) {
    // Bare domains: "linkedin.com/in/jane", "www.janedoe.com"
    if (!/^[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+(\/\S*)?$/.test(v)) return null
    v = `https://${v}`
  }

  try {
    const u = new URL(v)
    if (u.protocol !== "https:" && u.protocol !== "http:") return null
    if (!u.hostname.includes(".")) return null
    return u.toString()
  } catch {
    return null
  }
}

/** Every usable profile URL from a member's socials, deduplicated. */
export function profileUrls(socials: Record<string, unknown> | null | undefined): string[] {
  if (!socials) return []
  const out = Object.entries(socials)
    .map(([k, v]) => toProfileUrl(k, v))
    .filter((u): u is string => Boolean(u))
  return [...new Set(out)]
}
