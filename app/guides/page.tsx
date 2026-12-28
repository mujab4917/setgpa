import type { Metadata } from "next";
import Link from "next/link";

import { GuideBrowser } from "@/components/guides/GuideBrowser";
import { GuideCover } from "@/components/guides/GuideCover";
import { GuideCta } from "@/components/guides/GuideParts";
import { GuideSearch, type SearchEntry } from "@/components/guides/GuideSearch";
import { QuickAnswers } from "@/components/guides/QuickAnswers";
import { UniversityFinder } from "@/components/guides/UniversityFinder";
import { VideoCredits } from "@/components/guides/VideoCredits";
import { VideoPlayer } from "@/components/guides/VideoPlayer";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { CalculatorIcon, DiplomaScrollIcon, GradeMedalIcon, OpenBookIcon } from "@/components/ui/FloatingObjects";
import { Reveal } from "@/components/ui/Reveal";
import { getSummary, guideSummaries } from "@/data/guide-index";
import { videos } from "@/data/videos";
import { getAllUniversitiesForSearch } from "@/lib/queries/universities";
import { routes } from "@/lib/routes";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd, videoJsonLd, webPageJsonLd } from "@/lib/seo/schema";
import { socialLinks } from "@/lib/site-config";

/**
 * GUIDES HUB -> /guides
 *
 * Laid out as a blog front page: a short top with search, then the guide cards
 * straight away. Below them come the videos (the newest large, the rest beside
 * it), a university picker and quick answers. Guides written as data
 * (data/articles) appear automatically; the two hand-built ones are listed in
 * data/guide-index.ts, and videos in data/videos.ts.
 */

export const revalidate = 3600;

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
  { href: routes.gradingSystem(), heading: "I have my marks and want my grade", hint: "Marks to grade at Pakistani universities", Icon: GradeMedalIcon },
  { href: routes.cgpaToPercentage(), heading: "I have a CGPA and need a percentage", hint: "CGPA to percentage converter", Icon: CalculatorIcon },
  { href: routes.sgpaToCgpa(), heading: "I have my semester results", hint: "SGPA to CGPA calculator", Icon: DiplomaScrollIcon },
  { href: routes.cgpaFullForm(), heading: "I want the terms explained", hint: "CGPA, SGPA and GPA in plain words", Icon: OpenBookIcon },
];

const jumps = [
  { href: routes.cgpaToPercentage(), label: "CGPA to percentage" },
  { href: routes.gpaVsCgpa(), label: "GPA vs CGPA" },
  { href: routes.gradingSystem(), label: "Grading system" },
  { href: routes.targetPlanner(), label: "Target GPA" },
];

const heading = "font-serif text-xl font-semibold text-ink-900 sm:text-2xl";

const delay = (seconds: number) => ({ "--d": `${seconds}s` }) as React.CSSProperties;

export default async function GuidesPage() {
  const universities = await getAllUniversitiesForSearch();
  const start = getSummary(routes.howToCalculateGpa());
  const channel = socialLinks.find((link) => link.name === "YouTube")?.href;
  const [newest, ...moreVideos] = videos;

  const entries: SearchEntry[] = [
    ...guideSummaries.map((g) => ({ kind: "guide" as const, href: g.href, title: g.title, detail: "Guide", words: g.description })),
    ...universities.map((u) => ({
      kind: "university" as const,
      href: routes.university(u.citySlug, u.slug),
      title: u.name,
      detail: u.cityName,
      words: u.shortName ?? "",
    })),
  ];

  return (
    <div data-wide-page className="art-live bg-white">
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
      {videos.map((video) => (
        <JsonLd key={video.id} data={videoJsonLd(video)} />
      ))}

      {/* ---------- Short top: headline, search and quick links ---------- */}
      <section className="relative border-b border-ink-900/10">
        {/* Faint graph paper, as on a gradebook page. */}
        <div aria-hidden="true" className="guide-paper absolute inset-0" />
        <Container className="relative py-3 sm:py-4">
          <Breadcrumbs
            items={[
              { label: "Home", href: routes.home() },
              { label: "Guides", href: routes.guides() },
            ]}
          />
          <div className="mx-auto flex max-w-3xl flex-col items-center pb-1 text-center">
            <h1 className="guide-rise mt-2 font-serif text-[1.9rem] font-semibold leading-[1.1] tracking-[-0.025em] text-ink-900 [text-wrap:balance] sm:text-[2.9rem]">
              Master your grades, GPA &amp; CGPA
            </h1>
            <p className="guide-rise mt-1.5 text-sm leading-relaxed text-ink-700 [text-wrap:balance] sm:text-base" style={delay(0.04)}>
              Step-by-step guides, free converters and calculators for {universities.length} Pakistani universities. No
              account needed.
            </p>
            {/* Above the items that follow, so its list of results is not covered. */}
            <div className="guide-rise relative z-20 mt-3 w-full text-left sm:mt-4" style={delay(0.08)}>
              <GuideSearch entries={entries} />
            </div>
            <div className="hidden sm:block">
              <div className="guide-rise chip-row chip-row--wrap chip-row--center mt-3 items-center text-sm" style={delay(0.12)}>
                <span className="mr-1 font-bold text-ink-900">Jump to</span>
                {jumps.map((jump) => (
                  <Link
                    key={jump.href}
                    href={jump.href}
                    className="rounded-full border border-ink-900/15 bg-white px-3 py-1 font-semibold text-ink-900 transition-all duration-150 hover:-translate-y-0.5 hover:border-brand-600 hover:bg-brand-50 motion-reduce:transform-none"
                  >
                    {jump.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ---------- The guide cards ---------- */}
      <div className="py-4 sm:py-5">
        <Container>
          <GuideBrowser guides={guideSummaries} videoHref={videos.length > 0 ? "#videos" : undefined} />
        </Container>
      </div>

      {/* ---------- Videos: the newest large, the earlier ones small beside it ---------- */}
      {newest && (
        <section id="videos" aria-labelledby="videos-heading" className="scroll-mt-16 bg-brand-50 py-5">
          <Container>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 id="videos-heading" className={heading}>
                Video guides
              </h2>
              {channel && (
                <a
                  href={channel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center rounded-full border border-ink-900/15 bg-white px-4 text-sm font-bold text-terracotta-700 transition-all duration-150 hover:-translate-y-0.5 hover:border-terracotta-600 motion-reduce:transform-none"
                >
                  SetGPA on YouTube
                </a>
              )}
            </div>

            {/*
              The large video's width follows the screen's height, so the whole
              section fits on one laptop screen.
            */}
            <div className="mt-3 grid gap-4 md:grid-cols-2 lg:grid-cols-[clamp(26rem,calc((100svh_-_24.5rem)*1.78),50%)_minmax(0,1fr)]">
              <Reveal className="reveal-pop">
                <article className="flex h-full flex-col rounded-2xl border border-ink-900/10 bg-white p-2.5 shadow-elevation-2">
                  <VideoPlayer id={newest.id} title={newest.title} image={newest.image} art={newest.art} sizes="(min-width: 768px) 50vw, 100vw" />
                  <div className="px-1.5 pt-2.5">
                    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold text-terracotta-700">
                      <span className="rounded-full bg-terracotta-600 px-2.5 py-0.5 text-white">New video</span>
                      <span>{newest.length}</span>
                      <a href={`https://www.youtube.com/watch?v=${newest.id}`} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                        Watch on YouTube
                      </a>
                    </p>
                    <h3 className="mt-1.5 font-serif text-lg font-semibold leading-tight text-ink-900 lg:text-xl">{newest.title}</h3>
                    <p className="mt-1 text-sm leading-snug text-ink-700">{newest.summary}</p>
                    <VideoCredits video={newest} />
                  </div>
                </article>
              </Reveal>

              {moreVideos.length > 0 && (
                <ul className="flex flex-col gap-4">
                  {moreVideos.map((video, i) => (
                    <Reveal as="li" key={video.id} delay={(i + 1) * 70} className="reveal-pop flex-1">
                      <article className="flex h-full items-center gap-3 rounded-2xl border border-ink-900/10 bg-white p-2.5 shadow-elevation-1 transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-elevation-2 motion-reduce:transform-none lg:gap-4">
                        <div className="w-36 shrink-0 sm:w-56 md:w-[42%] lg:w-[44%]">
                          <VideoPlayer id={video.id} title={video.title} image={video.image} art={video.art} sizes="(min-width: 1024px) 320px, 224px" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-serif text-sm font-semibold leading-snug text-ink-900 lg:text-lg">{video.title}</h3>
                          <p className="mt-1.5 hidden text-sm leading-snug text-ink-700 lg:line-clamp-4">{video.summary}</p>
                          <p className="mt-1 text-xs font-bold text-terracotta-700">{video.length}</p>
                        </div>
                      </article>
                    </Reveal>
                  ))}
                </ul>
              )}
            </div>

            {/* Credits for the small pictures sit below, so their rows stay short. */}
            <div className="mt-2">
              {moreVideos.map((video) => (
                <VideoCredits key={video.id} video={video} named />
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* ---------- Find your university ---------- */}
      <section aria-labelledby="finder-heading" className="py-8 sm:py-10">
        <Container>
          <Reveal className="reveal-pop">
            <div className="rounded-2xl border border-ink-900/10 bg-white p-4 shadow-elevation-1 sm:p-6">
              <h2 id="finder-heading" className={heading}>
                Find your university&rsquo;s grade table and calculator
              </h2>
              <UniversityFinder
                universities={universities.map(({ citySlug, cityName, slug, name }) => ({ citySlug, cityName, slug, name }))}
              />
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ---------- Pick your goal ---------- */}
      <section aria-labelledby="goal-heading" className="bg-brand-50 py-8 sm:py-10">
        <Container>
          <h2 id="goal-heading" className={heading}>
            Start with what you have
          </h2>
          <p className="mt-1 text-sm text-ink-700">Pick the situation closest to yours.</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {goals.map((goal, i) => (
              <Reveal as="li" key={goal.href} delay={i * 50} className="reveal-pop">
                <Link
                  href={goal.href}
                  className="group flex h-full items-center gap-3 rounded-2xl border border-ink-900/10 bg-white p-3.5 shadow-elevation-1 transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-1 hover:border-brand-600 hover:shadow-elevation-2 motion-reduce:transform-none"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-marker-200 transition-transform duration-200 group-hover:-rotate-12 group-hover:scale-110">
                    <goal.Icon className="h-9 w-9" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-serif text-base font-semibold leading-snug text-ink-900 group-hover:text-brand-700">
                      {goal.heading}
                    </span>
                    <span className="mt-0.5 block text-xs text-ink-700">{goal.hint}</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* ---------- Start here (the editor's pick) ---------- */}
      {start && (
        <section aria-labelledby="start-heading" className="py-8 sm:py-10">
          <Container>
            <Reveal className="reveal-pop">
              <div className="flex flex-col gap-4 rounded-2xl border border-ink-900/10 bg-white p-4 shadow-elevation-1 md:flex-row md:items-center md:gap-6">
                <GuideCover cover={start.cover} className="aspect-[3/2] w-full shrink-0 rounded-xl md:w-56" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-terracotta-600">New to GPA?</p>
                  <h2 id="start-heading" className={`mt-1 ${heading}`}>
                    The method behind every number
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-700">{start.description}</p>
                  <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-900">
                    {start.points.map((point) => (
                      <li key={point} className="flex items-center gap-2">
                        <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta-500" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href={start.href}
                  className="inline-flex shrink-0 justify-center rounded-xl bg-terracotta-600 px-6 py-3 text-sm font-bold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-terracotta-700 motion-reduce:transform-none"
                >
                  Read the guide
                </Link>
              </div>
            </Reveal>
          </Container>
        </section>
      )}

      {/* ---------- Quick answers ---------- */}
      <QuickAnswers />

      {/* ---------- Closing band ---------- */}
      <Container className="pb-12 sm:pb-16">
        <GuideCta />
      </Container>
    </div>
  );
}
