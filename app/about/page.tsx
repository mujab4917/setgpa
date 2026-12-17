import type { Metadata } from "next";

import { PageHero } from "@/components/layout/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { LinkedInIcon, MailIcon, WhatsAppIcon } from "@/components/ui/icons";
import { aboutContent, footerContent } from "@/data/site-content";
import { getActiveCities } from "@/lib/queries/cities";
import { getAllUniversitiesForSearch } from "@/lib/queries/universities";
import { routes } from "@/lib/routes";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { FOUNDER, founderJsonLd, webPageJsonLd } from "@/lib/seo/schema";
import { siteConfig, socialLinks } from "@/lib/site-config";
import { buildWhatsAppLink, generalFeedbackMessage } from "@/lib/whatsapp";

/**
 * ABOUT PAGE -> /about
 *
 * A trust page. Students arriving from a search engine have no idea who wrote
 * these grade tables, and search engines reward sites that say plainly who is
 * behind the content and how it is produced.
 *
 * The counts are read from the database, so they never go out of date.
 *
 * All wording lives in data/site-content.ts -> aboutContent.
 */

export const metadata: Metadata = buildPageMetadata({
  title: aboutContent.metaTitle,
  description: aboutContent.metaDescription,
  path: "/about",
});

export const revalidate = 3600;

export default async function AboutPage() {
  const [cities, universities] = await Promise.all([getActiveCities(), getAllUniversitiesForSearch()]);

  const [whatItDoes, whereData, whatItIsNot, howToHelp] = aboutContent.sections;
  const email = siteConfig.contactEmail.trim();
  const whatsappHref = buildWhatsAppLink(generalFeedbackMessage());

  const linkedIn = socialLinks.find((link) => link.name === "LinkedIn")?.href;
  const facts: Array<[string, string]> = [
    ["Website", "setgpa.com"],
    ["What it is", "Free GPA and CGPA calculators with a target GPA planner"],
    ["Built by", `${FOUNDER.name}, ${FOUNDER.jobTitle} and software engineer`],
    ["Covers", `${universities.length} universities in ${cities.length} cities, in Pakistan and Uganda`],
    ["Launched", "2026"],
    ["Cost", "Free, no account needed"],
  ];

  const stats = [
    { value: String(cities.length), label: "cities" },
    { value: String(universities.length), label: "universities" },
    { value: "Free", label: "no account needed" },
  ];

  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          type: "AboutPage",
          name: aboutContent.heading,
          description: aboutContent.metaDescription,
          path: routes.about(),
        })}
      />
      <JsonLd data={founderJsonLd()} />
      <PageHero
        compact
        title={aboutContent.heading}
        description={aboutContent.intro}
        breadcrumbs={[
          { label: footerContent.homeLabel, href: routes.home() },
          { label: aboutContent.heading, href: routes.about() },
        ]}
      />

      <Container className="py-7 sm:py-10">
        {/* ---------- At a glance ---------- */}
        <ul className="grid grid-cols-3 gap-2.5 sm:gap-4" aria-label="SetGPA at a glance">
          {stats.map((stat) => (
            <li key={stat.label} className="rounded-2xl border border-ink-900/10 bg-white p-3.5 sm:p-5">
              <p className="tabular font-[family-name:var(--font-display)] text-3xl font-extrabold leading-none text-ink-900 sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1.5 text-xs leading-snug text-ink-700 sm:text-sm">{stat.label}</p>
            </li>
          ))}
        </ul>

        {/* ---------- Who is behind the site ---------- */}
        <section
          id="founder"
          aria-labelledby="founder-heading"
          className="mt-8 grid gap-6 rounded-2xl border border-ink-900/10 bg-white p-5 sm:mt-12 sm:rounded-3xl sm:p-9 lg:grid-cols-[1.3fr_1fr] lg:gap-12"
        >
          <div>
            <h2 id="founder-heading" className="text-xl font-extrabold text-ink-900 sm:text-3xl">
              Who is behind SetGPA
            </h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-ink-700 sm:text-base">
              <p>
                SetGPA is built and run by <strong className="text-ink-900">{FOUNDER.name}</strong>, a software engineer
                (BS in Software Engineering) and SEO analyst with three years of experience, currently at{" "}
                {FOUNDER.employer}. He designed, developed and publishes the whole site on his own: the product, the
                code, the grade tables and the SEO.
              </p>
              <p>
                The idea is about a year older than the site. Students had to use one tool for a semester GPA, another
                for a cumulative CGPA, and guess what they needed next. SetGPA puts all three in one place: a GPA
                calculator, a CGPA calculator and a target GPA planner that shows the grades a goal requires, so a
                student can see how much effort that goal takes before the semester starts.
              </p>
              <p>
                SetGPA is {FOUNDER.name.split(" ")[0]}&rsquo;s own independent project. It is not affiliated with or
                endorsed by any university listed on the site.
              </p>
            </div>
            {linkedIn && (
              <a
                href={linkedIn}
                target="_blank"
                rel="noopener noreferrer me"
                className="mt-4 inline-flex items-center gap-2 rounded-full border border-ink-900/15 px-5 py-2.5 text-sm font-bold text-ink-900 transition-colors hover:bg-ink-900/5"
              >
                <LinkedInIcon className="h-4 w-4" />
                {FOUNDER.name} on LinkedIn
              </a>
            )}
          </div>

          <dl className="grid content-start gap-3 text-sm">
            {facts.map(([term, detail]) => (
              <div key={term} className="border-b border-ink-900/10 pb-3 last:border-0 last:pb-0">
                <dt className="font-bold text-ink-900">{term}</dt>
                <dd className="mt-0.5 text-ink-700">{detail}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ---------- What the site does + principles ---------- */}
        <section className="mt-8 grid gap-5 sm:mt-12 lg:grid-cols-2 lg:gap-12">
          <div>
            <h2 className="text-xl font-extrabold text-ink-900 sm:text-3xl">{whatItDoes.heading}</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-700 sm:mt-3 sm:text-lg">{whatItDoes.body}</p>
          </div>

          <div>
            <h2 className="text-lg font-extrabold text-ink-900 sm:text-xl">{aboutContent.principlesHeading}</h2>
            <ul className="mt-3 space-y-2.5">
              {aboutContent.principles.map((principle) => (
                <li
                  key={principle.title}
                  className="flex gap-3 rounded-2xl border border-ink-900/10 bg-white p-3.5 sm:p-4"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white"
                  >
                    &#10003;
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-ink-900 sm:text-base">{principle.title}</span>
                    <span className="block text-sm text-ink-700">{principle.body}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- Where the data comes from: a real sequence ---------- */}
        <section aria-labelledby="data-heading" className="mt-8 sm:mt-14">
          <h2 id="data-heading" className="text-xl font-extrabold text-ink-900 sm:text-3xl">
            {aboutContent.stepsHeading}
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-700 sm:text-base">{whereData.body}</p>

          <ol className="mt-4 grid gap-2.5 sm:mt-6 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {aboutContent.steps.map((step, index) => (
              <li
                key={step.title}
                className="flex items-start gap-3.5 rounded-2xl border border-ink-900/10 bg-white p-3.5 sm:block sm:p-5"
              >
                <span
                  aria-hidden="true"
                  className="font-[family-name:var(--font-display)] text-3xl font-extrabold leading-none text-brand-300 sm:text-5xl"
                >
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-base font-bold text-ink-900 sm:mt-3 sm:text-lg">{step.title}</h3>
                  <p className="mt-0.5 text-[13px] leading-snug text-ink-700 sm:mt-1.5 sm:text-sm sm:leading-relaxed">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ---------- What it is not ---------- */}
        <section
          aria-labelledby="not-heading"
          className="mt-8 rounded-2xl border border-marker-400/60 bg-marker-200 p-4 sm:mt-14 sm:rounded-3xl sm:p-8"
        >
          <h2 id="not-heading" className="text-lg font-extrabold text-ink-900 sm:text-2xl">
            {whatItIsNot.heading}
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-900 sm:text-base">{whatItIsNot.body}</p>
        </section>

        {/* ---------- How you can help ---------- */}
        <section
          aria-labelledby="help-heading"
          className="mt-4 rounded-2xl bg-brand-800 p-5 text-white sm:mt-6 sm:rounded-3xl sm:p-10"
        >
          <h2 id="help-heading" className="text-xl font-extrabold sm:text-3xl">
            {howToHelp.heading}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/80 sm:mt-3 sm:text-base">{howToHelp.body}</p>
          <div className="mt-4 flex flex-wrap gap-2.5 sm:mt-6 sm:gap-3">
            {whatsappHref && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-marker-300 px-5 py-2.5 text-sm font-bold text-ink-900 transition-colors hover:bg-marker-400"
              >
                <WhatsAppIcon />
                Message on WhatsApp
              </a>
            )}
            <a
              href={routes.contact()}
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-white/10"
            >
              {email ? <MailIcon /> : null}
              All the ways to contact us
            </a>
          </div>
        </section>
      </Container>
    </>
  );
}
