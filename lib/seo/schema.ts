/**
 * JSON-LD builders (Schema.org structured data).
 *
 * RULES THIS FILE FOLLOWS, so Google's Rich Results Test and the Schema.org
 * validator report no errors and no warnings:
 *
 *   - Only types whose required fields we can always fill truthfully:
 *     Organization, WebSite, WebPage, CollectionPage, Article, BreadcrumbList,
 *     CollegeOrUniversity and FAQPage.
 *   - Every block is SELF-CONTAINED: author and publisher are written out in
 *     full instead of pointing at an @id defined on another page.
 *   - NOT used on purpose:
 *       WebApplication / SoftwareApplication - Google's rich-result version
 *         requires a star rating or review, which we must never invent.
 *       HowTo - deprecated by Google.
 *       SearchAction - our search box is not a URL-based search.
 *
 * Every URL is absolute (https://setgpa.com/...).
 */

import { siteConfig, socialLinks } from "@/lib/site-config";
import { absoluteUrl } from "@/lib/seo/metadata";

const CONTEXT = "https://schema.org";

/** Brand logo files, produced by scripts/generate-brand-assets.mjs. */
export const LOGO_URL = () => absoluteUrl("/logo.png");
export const LOGO_SQUARE_URL = () => absoluteUrl("/logo-square.png");
/** The default 1200x630 share image (public/og-image.png). */
export const SHARE_IMAGE_URL = () => absoluteUrl("/og-image.png");

/** Organization reference reused inside other blocks. */
function organizationNode() {
  return {
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: {
      "@type": "ImageObject",
      url: LOGO_SQUARE_URL(),
      width: 512,
      height: 512,
    },
  };
}

/** The person who builds and runs SetGPA. Shown on the About page and referenced by the organisation. */
export const FOUNDER = {
  name: "Syed Mujab",
  jobTitle: "SEO Analyst",
  employer: "dubizzle Labs",
  degree: "BS Software Engineering",
  /** A personal profile, not the SetGPA company page in the site's social links. */
  linkedIn: "https://www.linkedin.com/in/mujab-seo-analyst",
} as const;

function profileUrl(name: string): string | undefined {
  return socialLinks.find((link) => link.name === name)?.href;
}

/** Facebook is still a placeholder home-page link, so only real profile URLs go into schema. */
function realProfile(href: string | undefined): string | undefined {
  return href && !/^https:\/\/www\.(facebook|instagram)\.com\/?$/.test(href) ? href : undefined;
}

export function founderJsonLd() {
  const sameAs = [FOUNDER.linkedIn];
  return {
    "@context": CONTEXT,
    "@type": "Person",
    "@id": absoluteUrl("/about#founder"),
    name: FOUNDER.name,
    jobTitle: FOUNDER.jobTitle,
    url: absoluteUrl("/about"),
    worksFor: { "@type": "Organization", name: FOUNDER.employer },
    knowsAbout: ["SEO", "Software engineering", "University GPA and CGPA calculation"],
    sameAs,
  };
}

/** Site-wide organisation: who runs SetGPA. Used on the homepage. */
export function organizationJsonLd() {
  const sameAs = ["Instagram", "YouTube", "LinkedIn"].map((name) => realProfile(profileUrl(name))).filter(Boolean);
  return {
    "@context": CONTEXT,
    ...organizationNode(),
    description: siteConfig.defaultMetaDescription,
    founder: { "@type": "Person", "@id": absoluteUrl("/about#founder"), name: FOUNDER.name },
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

/** The website itself. Used on the homepage. */
export function websiteJsonLd() {
  return {
    "@context": CONTEXT,
    "@type": "WebSite",
    name: siteConfig.name,
    alternateName: "SetGPA Pakistan GPA Calculator",
    url: siteConfig.url,
    inLanguage: "en",
    publisher: organizationNode(),
  };
}

/** A normal page (homepage, about, contact, calculators). */
export function webPageJsonLd(input: {
  name: string;
  description: string;
  path: string;
  type?: "WebPage" | "CollectionPage" | "AboutPage" | "ContactPage";
}) {
  return {
    "@context": CONTEXT,
    "@type": input.type ?? "WebPage",
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    inLanguage: "en",
    isPartOf: { "@type": "WebSite", name: siteConfig.name, url: siteConfig.url },
  };
}

/** A SetGPA YouTube video shown on a page. */
export function videoJsonLd(video: {
  id: string;
  title: string;
  summary: string;
  seconds: number;
  uploaded: string;
  image?: string;
}) {
  return {
    "@context": CONTEXT,
    "@type": "VideoObject",
    name: video.title,
    description: video.summary,
    thumbnailUrl: video.image ? absoluteUrl(video.image) : `https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`,
    uploadDate: video.uploaded,
    duration: `PT${Math.floor(video.seconds / 60)}M${video.seconds % 60}S`,
    embedUrl: `https://www.youtube-nocookie.com/embed/${video.id}`,
  };
}

/** An editorial guide. Self-contained, with author, publisher, image and dates. */
export function articleJsonLd(input: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified: string;
}) {
  const url = absoluteUrl(input.path);
  return {
    "@context": CONTEXT,
    "@type": "Article",
    headline: input.headline,
    description: input.description,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    image: [SHARE_IMAGE_URL()],
    inLanguage: "en",
    datePublished: input.datePublished,
    dateModified: input.dateModified,
    author: { "@type": "Person", "@id": absoluteUrl("/about#founder"), name: FOUNDER.name, url: absoluteUrl("/about") },
    publisher: organizationNode(),
  };
}

/**
 * FAQPage markup for a list of questions that is ALSO shown on the page.
 *
 * Google no longer shows expandable FAQ rich results for most sites, so this is
 * not a ranking trick. It is accurate structured data that other search
 * engines and AI tools can read. The rule that keeps it valid: it is built
 * from the very same list the visitor sees (see UniversityFaq), so the markup
 * can never claim a question or answer that is not on the page. Answers are
 * plain text (FaqItem.answer).
 */
export function faqJsonLd(items: ReadonlyArray<{ question: string; answer: string }>) {
  return {
    "@context": CONTEXT,
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

/** "Home > City > University". Every item has a name and an absolute URL. */
export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": CONTEXT,
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/**
 * The university a page is about. Only facts we hold are included: the name,
 * the city and (when we have one) the official website.
 */
export function universityJsonLd(input: {
  name: string;
  shortName?: string | null;
  city: string;
  website?: string | null;
  pagePath: string;
}) {
  return {
    "@context": CONTEXT,
    "@type": "CollegeOrUniversity",
    name: input.name,
    ...(input.shortName && input.shortName !== input.name ? { alternateName: input.shortName } : {}),
    ...(input.website ? { url: input.website } : {}),
    address: {
      "@type": "PostalAddress",
      addressLocality: input.city,
      addressCountry: "PK",
    },
    mainEntityOfPage: absoluteUrl(input.pagePath),
  };
}

/** Serialises JSON-LD safely for a <script> tag (a "<" can never close the tag early). */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
