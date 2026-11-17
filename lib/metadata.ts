import type { Metadata } from "next"

export const siteName = "Brian Vercauteren"

type PageMetadata = {
  /** Tab title before " · Brian Vercauteren" is added. Use `absolute` to skip the suffix. */
  title: string | { absolute: string }
  description: string
  /** Path from the site root, e.g. "/about". Becomes the canonical URL on brianv.me. */
  path: string
}

// Canonical URL plus matching Open Graph fields, so search results and shared
// links point at brianv.me, not the vercel.app address. Open Graph in a page
// replaces the root layout's, so siteName and type are repeated here.
export function pageMetadata({ title, description, path }: PageMetadata): Metadata {
  const ogTitle = typeof title === "string" ? `${title} · ${siteName}` : title.absolute
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: ogTitle,
      description,
      url: path,
      siteName,
      type: "website",
      locale: "en_US",
    },
  }
}
