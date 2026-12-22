import { llmsIndex } from "@/lib/llms"

// Rebuilt hourly so new guides show up on their publish date.
export const revalidate = 3600

export function GET() {
  return new Response(llmsIndex(), {
    headers: { "Content-Type": "text/markdown; charset=utf-8", "Cache-Control": "public, max-age=3600, s-maxage=3600" },
  })
}
