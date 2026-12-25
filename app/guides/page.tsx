import type { Metadata } from "next";
import Link from "next/link";

import { GuideBrowser } from "@/components/guides/GuideBrowser";
import { GuideCover } from "@/components/guides/GuideCover";
import { GuideHeroBand } from "@/components/guides/GuideHeroBand";
import { GuideCta } from "@/components/guides/GuideParts";
import { QuickAnswers } from "@/components/guides/QuickAnswers";
import { VideoPlayer } from "@/components/guides/VideoPlayer";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { getSummary, guideSummaries } from "@/data/guide-index";
import { videos } from "@/data/videos";
import { routes } from "@/lib/routes";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo/schema";
import { socialLinks } from "@/lib/site-config";

/**
 * GUIDES HUB -> /guides
 *
 * A magazine front page: a headline and the newest guide, every guide as an
 * illustrated card, shortcuts by goal, a "start here" feature and a list of
 * quick answers. Guides written as data (data/articles) appear automatically;
 * the two hand-built ones are listed in data/guide-index.ts.
 */

const TITLE = "GPA and CGPA Guides: Formulas, Conversions, Examples";
const DESCRIPTION =
  "Plain-language GPA and CGPA guides with worked examples: formulas, CGPA to percentage, SGPA to CGPA and what each term means.";

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: routes.guides(),
});

/** Shortcuts by what the reader has in front of them. */
const goals = [
  { href: routes.gradingSystem(), heading: "I have my marks and want my grade", hint: "Marks to grade at Pakistani universities" },
  { href: routes.cgpaToPercentage(), heading: "I have a CGPA and need a percentage", hint: "CGPA to percentage converter" },
  { href: routes.sgpaToCgpa(), heading: "I have my semester results", hint: "SGPA to CGPA calculator" },
  { href: routes.cgpaFullForm(), heading: "I want the terms explained", hint: "CGPA, SGPA and GPA in plain words" },
];

export default function GuidesPage() {
  const [lead] = guideSummaries;
  const start = getSummary(routes.howToCalculateGpa());
  const channel = socialLinks.find((link) => link.name === "YouTube")?.href;

  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          type: "CollectionPage",
          name: "GPA and CGPA guides",
          description: DESCRIPTION,
          path: routes.guides(),
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: routes.home() },
          { name: "Guides", path: routes.guides() },
        ])}
      />

      {/* ---------- Hero: headline + the newest guide ---------- */}
      <GuideHeroBand tone="brand" glyph="4.0">
        <Container className="relative z-10 grid gap-6 pb-9 pt-5 sm:gap-12 sm:pb-24 sm:pt-10 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-14 lg:pb-28 lg:pt-14">
          <div>
            <Breadcrumbs
              onDark
              items={[
                { label: "Home", href: routes.home() },
                { label: "Guides", href: routes.guides() },
              ]}
            />
            <h1 className="mt-4 font-serif text-[1.9rem] font-semibold leading-[1.06] tracking-[-0.03em] text-[#fbf6ea] sm:mt-6 sm:text-7xl sm:leading-[1]">
              Grades, explained so you can check them yourself.
            </h1>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#fbf6ea]/85 sm:mt-6 sm:text-lg">
              Short guides with real numbers and free converters for GPA, CGPA and SGPA, whichever country or
              grading scale you study under.
            </p>
            <dl className="mt-5 flex gap-6 border-t border-white/20 pt-4 sm:mt-9 sm:gap-9 sm:pt-6">
              {[
                [String(guideSummaries.length), "guides"],
                ["2", "free converters"],
                ["4.0 & 10", "point scales"],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="sr-only">{label}</dt>
                  <dd className="font-serif text-2xl font-semibold text-marker-300 sm:text-4xl">{value}</dd>
                  <dd className="text-sm text-white/75">{label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <Link href={lead.href} className="group relative hidden pb-6 sm:block">
            <span aria-hidden="true" className="absolute -right-5 -top-6 h-32 w-32 rounded-full bg-marker-300 sm:h-44 sm:w-44" />
            <span aria-hidden="true" className="absolute -left-5 bottom-12 h-24 w-24 rotate-12 rounded-3xl bg-terracotta-500 sm:h-28 sm:w-28" />
            <GuideCover
              cover={lead.cover}
              className="relative aspect-[3/2] rounded-[2rem] shadow-elevation-3 ring-1 ring-white/15 transition-transform duration-300 group-hover:-translate-y-1"
            />
            <div className="absolute bottom-0 left-4 right-4 rounded-2xl bg-white p-5 text-ink-900 shadow-elevation-2 sm:left-8 sm:right-auto sm:max-w-sm">
              <p className="text-xs font-bold text-terracotta-600">New: {lead.category}</p>
              <p className="mt-1 font-serif text-lg font-semibold leading-snug group-hover:text-brand-700">
                {lead.title}
              </p>
              <p className="mt-1 text-sm text-ink-700">{lead.readingMinutes} min read</p>
            </div>
          </Link>
        </Container>
      </GuideHeroBand>

      {/* ---------- Latest guides ---------- */}
      <section aria-labelledby="latest-heading" className="py-8 sm:py-16">
        <Container>
          <h2 id="latest-heading" className="font-serif text-2xl font-semibold text-ink-900 sm:text-4xl">
            Latest guides
          </h2>
          <p className="mt-2 max-w-xl text-ink-700">Every guide, newest first. Filter by topic.</p>
          <div className="mt-7">
            <GuideBrowser guides={guideSummaries} />
          </div>
        </Container>
      </section>

      {/* ---------- Pick your goal ---------- */}
      <section aria-labelledby="goal-heading" className="bg-brand-50 py-12 sm:py-16">
        <Container>
          <h2 id="goal-heading" className="font-serif text-2xl font-semibold text-ink-900 sm:text-4xl">
            Start with what you have
          </h2>
          <p className="mt-2 max-w-xl text-ink-700">Pick the situation closest to yours.</p>
          <ul className="mt-5 grid gap-3 sm:mt-7 sm:gap-5 md:grid-cols-2 lg:grid-cols-4">
            {goals.map((goal) => {
              const g = getSummary(goal.href);
              if (!g) return null;
              return (
                <li key={goal.href}>
                  <Link
                    href={goal.href}
                    className="group block overflow-hidden rounded-3xl bg-white shadow-elevation-1 transition-shadow hover:shadow-elevation-2"
                  >
                    <GuideCover cover={g.cover} className="hidden aspect-[16/9] sm:block" />
                    <span className="block p-4 sm:p-6">
                      <span className="block font-serif text-[1.35rem] font-semibold leading-snug text-ink-900 group-hover:text-brand-700">
                        {goal.heading}
                      </span>
                      <span className="mt-2 block text-sm text-ink-700">{goal.hint}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* ---------- Videos from the YouTube channel ---------- */}
      {videos.length > 0 && (
        <section aria-labelledby="videos-heading" className="py-10 sm:py-20">
          <Container>
            <h2 id="videos-heading" className="font-serif text-2xl font-semibold text-ink-900 sm:text-4xl">
              Watch on YouTube
            </h2>
            <ul className="mt-5 space-y-10 sm:mt-8">
              {videos.map((video) => (
                <li key={video.id} className="grid items-start gap-5 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
                  <VideoPlayer id={video.id} title={video.title} image={video.image} />
                  <div>
                    <h3 className="font-serif text-xl font-semibold leading-snug text-ink-900 sm:text-3xl">{video.title}</h3>
                    <p className="mt-2 text-sm font-semibold text-terracotta-600">{video.length}</p>
                    <p className="mt-3 text-base leading-relaxed text-ink-700">{video.summary}</p>
                    {channel && (
                      <a
                        href={channel}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 inline-flex rounded-full bg-ink-900 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-700"
                      >
                        More on the SetGPA channel
                      </a>
                    )}
                    <p className="mt-5 text-xs leading-relaxed text-ink-700">
                      Photos in the picture:{" "}
                      {video.credits.map((credit, i) => (
                        <span key={credit.href}>
                          {i > 0 && "; "}
                          <a href={credit.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                            {credit.label}
                          </a>
                        </span>
                      ))}
                      . {video.licence}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {/* ---------- Start here (the editor's pick) ---------- */}
      {start && (
        <section aria-labelledby="start-heading" className="py-8 sm:py-20">
          <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="relative hidden sm:block">
              <GuideCover cover={start.cover} className="aspect-[4/3] rounded-[2rem] shadow-elevation-3" />
              <span
                aria-hidden="true"
                className="absolute -right-2 -top-4 flex h-24 w-24 rotate-6 items-center justify-center rounded-full bg-marker-300 text-center font-serif text-base font-semibold leading-tight text-ink-900 shadow-elevation-2 sm:-right-6 sm:h-28 sm:w-28"
              >
                Start
                <br />
                here
              </span>
            </div>
            <div>
              <p className="text-sm font-bold text-terracotta-600">New to GPA?</p>
              <h2 id="start-heading" className="mt-2 font-serif text-2xl font-semibold leading-tight text-ink-900 sm:text-5xl">
                The method behind every number
              </h2>
              <p className="mt-3 max-w-lg text-base leading-relaxed text-ink-700 sm:mt-4 sm:text-lg">{start.description}</p>
              <ul className="mt-5 space-y-2.5">
                {start.points.map((point) => (
                  <li key={point} className="flex gap-3 text-base text-ink-900">
                    <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-terracotta-500" />
                    {point}
                  </li>
                ))}
              </ul>
              <Link
                href={start.href}
                className="mt-7 inline-flex rounded-full bg-ink-900 px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-brand-700"
              >
                Read the guide
              </Link>
            </div>
          </Container>
        </section>
      )}

      {/* ---------- Quick answers ---------- */}
      <QuickAnswers />

      {/* ---------- Closing band ---------- */}
      <Container className="pb-12 sm:pb-16">
        <GuideCta />
      </Container>
    </>
  );
}
