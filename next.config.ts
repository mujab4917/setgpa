import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the production build strict: type errors and lint errors should fail the build.
  typescript: { ignoreBuildErrors: false },
  // The guides moved under /guides. Permanent (308) redirects keep old links,
  // bookmarks and any search results for the old addresses working.
  async redirects() {
    return [
      // Vercel's own address for the live project serves the same pages as
      // setgpa.com. Send it to the real domain so search engines only ever see one.
      // Only this exact host: test links for other branches live on other hosts.
      {
        source: "/:path*",
        has: [{ type: "host", value: "setgpa.vercel.app" }],
        destination: "https://setgpa.com/:path*",
        permanent: true,
      },
      { source: "/how-to-calculate-gpa", destination: "/guides/how-to-calculate-gpa", permanent: true },
      { source: "/gpa-vs-cgpa", destination: "/guides/gpa-vs-cgpa", permanent: true },
      // NFC-IET is in Multan, not Faisalabad, so its page moved cities.
      { source: "/universities/faisalabad/nfc-iet-faisalabad", destination: "/universities/multan/nfc-iet-multan", permanent: true },
    ];
  },
  // Security headers on EVERY response, including server-rendered pages and
  // /_next/image. (netlify.toml has the same headers from the Netlify days, but a
  // host only applies those to static files, so they are set here for every page.)
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  // Modern image formats for any logos you add later under /public.
  images: {
    remotePatterns: [{ protocol: "https", hostname: "upload.wikimedia.org", pathname: "/wikipedia/commons/**" }],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
