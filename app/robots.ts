import type { MetadataRoute } from "next"

import { site } from "@/lib/site"

// Lets search engines crawl everything and points them at the sitemap.
// Pages that shouldn't be indexed (tokens, resume variants) opt out with robots: { index: false }.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  }
}
