import type { Metadata, Viewport } from "next";
import { Gabarito, Instrument_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { shareImage, siteName } from "@/lib/metadata";
import { homeDescription, site } from "@/lib/site";

const gabarito = Gabarito({
  variable: "--font-gabarito",
  subsets: ["latin"],
});

const instrument = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    template: `%s · ${siteName}`,
    default: `${siteName} · Product Designer`,
  },
  description: homeDescription,
  applicationName: siteName,
  authors: [{ name: siteName, url: site.url }],
  openGraph: { siteName, type: "website", locale: "en_US", images: [shareImage] },
  twitter: { card: "summary_large_image", images: [shareImage] },
};

export const viewport: Viewport = {
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${gabarito.variable} ${instrument.variable} h-full overflow-x-clip antialiased`}
    >
      <body className="min-h-full flex flex-col overflow-x-clip">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
