import type { MetadataRoute } from "next"

import { liveCaseStudies } from "@/lib/case-studies"
import { site } from "@/lib/site"

// Pages search engines should index. Coming-soon case studies join once they go live.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, priority: 1 },
    ...liveCaseStudies.map((study) => ({ url: `${site.url}/work/${study.slug}`, priority: 0.8 })),
    { url: `${site.url}/about`, priority: 0.6 },
  ]
}
