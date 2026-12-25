/**
 * Site-wide configuration.
 *
 * EDIT HERE: site name, tagline, default SEO text, WhatsApp number fallback.
 * Values that change between your computer and the live site come from
 * environment variables (.env) - see .env.example.
 */

export const siteConfig = {
  /** Shown in the header, the footer and the browser tab. */
  name: "SetGPA",
  /** Short line under the logo. */
  tagline: "University-specific GPA & CGPA calculators",

  /**
   * Public base URL. Used for canonical URLs, sitemap.xml and Open Graph.
   * Set NEXT_PUBLIC_SITE_URL in .env (local) and in your hosting dashboard (production).
   */
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ??
    // Production builds default to the real domain, so canonical URLs and the
    // sitemap can never accidentally say "localhost". Local dev stays local.
    (process.env.NODE_ENV === "production" ? "https://setgpa.com" : "http://localhost:3000")
  ).replace(/\/$/, ""),

  /** Default <title> and meta description for pages that do not set their own. */
  defaultMetaTitle: "GPA Calculator Pakistan: Free CGPA Calculator",
  defaultMetaDescription:
    "Free GPA calculator and CGPA calculator for Pakistani universities. Pick your university and use its own grade table for GPA, CGPA and target grades.",

  /**
   * WhatsApp number in international format, digits only (no +, no spaces).
   * EDIT HERE: set NEXT_PUBLIC_WHATSAPP_NUMBER in .env - do not type your number in the code.
   */
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",

  /**
   * Public contact email. Set NEXT_PUBLIC_CONTACT_EMAIL in .env.
   * Leave the variable empty to hide the email everywhere on the site.
   */
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",

  /**
   * Whether search engines may index this build. Only the live site may be.
   *
   * Vercel (where the site is hosted) sets VERCEL_ENV to "production" for the
   * live deployment and "preview" for the private test link of every branch.
   * Netlify's CONTEXT is still honoured in case the site is ever built there.
   * Outside both (local development) the site counts as indexable, which has
   * no effect because it is not public.
   */
  indexable: process.env.VERCEL_ENV
    ? process.env.VERCEL_ENV === "production"
    : (process.env.CONTEXT ?? "production") === "production",

  /**
   * Google Analytics 4 Measurement ID. It is public by design (every visitor can
   * see it in the page source), so it is safe in Git. Override it with
   * NEXT_PUBLIC_GA_MEASUREMENT_ID; set that variable to an empty string to turn
   * Analytics off completely.
   */
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "G-4YQY277MGM",

  /**
   * Open Graph locale. The site now serves students worldwide, so it uses the
   * neutral English default instead of Pakistan-only "en_PK".
   */
  locale: "en_US",
} as const;

/**
 * Social profiles shown in the header and footer.
 *
 * EDIT HERE: replace each `href` with your real profile URL. Set a value to
 * an empty string to hide that icon - nothing else needs changing.
 *
 * These are PLACEHOLDER links pointing at each platform's home page. Replace
 * them before you launch, otherwise visitors land on a generic page.
 */
export const socialLinks = [
  { name: "Facebook", href: "https://www.facebook.com/", icon: "facebook" },
  { name: "Instagram", href: "https://www.instagram.com/setgpa", icon: "instagram" },
  { name: "YouTube", href: "https://www.youtube.com/@setgpa", icon: "youtube" },
  // SetGPA's company page. The founder's own profile is in lib/seo/schema.ts.
  { name: "LinkedIn", href: "https://www.linkedin.com/company/setgpa", icon: "linkedin" },
] as const;

export type SocialIconName = (typeof socialLinks)[number]["icon"];
