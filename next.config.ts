import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: { globalNotFound: true },
  skipTrailingSlashRedirect: true,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
        pathname: "/wikipedia/commons/**",
      },
      // Attributed instructional screenshots used in the WPS recovery guide.
      ...["res-academy.cache.wpscdn.com", "www.cisdem.com", "www.aiseesoft.de", "www.donemax.com", "support.microsoft.com", "www.stellarinfo.com", "www.easeus.de"].map((hostname) => ({ protocol: "https" as const, hostname, pathname: "/**" })),
    ],
  },
  // Redirect only where a genuine content-equivalent destination is verified.
  // Keep weaker historical matches in the review inventory; never redirect everything to /.
  async redirects() {
    return [
      { source: "/stores", destination: "/services/stores", permanent: true },
      { source: "/favicon.ico", destination: "/icon", statusCode: 301 },
      { source: "/sitemap_index.xml", destination: "/sitemap.xml", statusCode: 301 },
      { source: "/articles/active-recall", destination: "/knowledge/active-recall-retrieval-practice-self-testing", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      {
        source: "/llms.txt",
        headers: [
          { key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" },
        ],
      },
    ];
  },
};

export default nextConfig;
