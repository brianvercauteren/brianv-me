import type { Metadata } from "next"

export const siteName = "Brian Vercauteren"

// The social share image for every page. Rebuild it with `npm run og:image`.
export const shareImage = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Brian Vercauteren, product designer: \u201cClear design for products that can\u2019t be simple.\u201d Shown with his redesigned Wall Street Journal stock quote page on mobile and desktop.",
}

type PageMetadata = {
  /** Tab title before " · Brian Vercauteren" is added. Use `absolute` to skip the suffix. */
  title: string | { absolute: string }
  description: string
  /** Path from the site root, e.g. "/about". Becomes the canonical URL on brianv.me. */
  path: string
}

// Canonical URL plus matching Open Graph fields, so search results and shared
// links point at brianv.me, not the vercel.app address. Open Graph in a page
// replaces the root layout's, so siteName, type and the image are repeated here.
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
      images: [shareImage],
    },
  }
}
