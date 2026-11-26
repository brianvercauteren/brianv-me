import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // The resume's file name is its URL, so it saves as Brian-Vercauteren-Resume.pdf.
  // /resume.pdf was its old URL and stays redirected so shared links keep
  // working. /resume is a shortcut to it.
  async redirects() {
    return [
      { source: "/resume.pdf", destination: "/Brian-Vercauteren-Resume.pdf", permanent: true },
      { source: "/resume", destination: "/Brian-Vercauteren-Resume.pdf", permanent: false },
    ];
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
