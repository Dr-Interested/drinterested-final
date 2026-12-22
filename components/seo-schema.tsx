interface SEOSchemaProps {
  schema?: object
  // Unique per page, so two blocks are easy to tell apart when debugging structured data.
  id: string
}

/**
 * JSON-LD rendered as a plain <script> in the server HTML. (It used next/script before, which
 * injects the block with JavaScript after the page loads: Google runs that JavaScript, but most
 * AI search crawlers such as GPTBot, ClaudeBot and PerplexityBot do not, so they never saw it.)
 */
export default function SeoSchema({ schema, id }: SEOSchemaProps) {
  if (!schema) return null

  return (
    <script
      id={id}
      type="application/ld+json"
      // Escaping "<" keeps a value like "</script>" from closing the tag early.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
    />
  )
}
