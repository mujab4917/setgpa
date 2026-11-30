import type { Metadata } from "next";
import Link from "next/link";

import { WhatsAppContact } from "@/components/feedback/WhatsAppContact";
import { GuideHeroBand } from "@/components/guides/GuideHeroBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { UniversitySearch } from "@/components/universities/UniversitySearch";
import { footerContent } from "@/data/site-content";
import { getAllUniversitiesForSearch } from "@/lib/queries/universities";
import { getRegion, REGION_ORDER, type Region } from "@/lib/regions";
import { routes } from "@/lib/routes";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo/schema";
import { generalFeedbackMessage } from "@/lib/whatsapp";
import type { UniversityListItem } from "@/types/domain";

/**
 * ALL UNIVERSITIES -> /universities
 *
 * A directory, laid out like the index of a book rather than a grid of cards:
 * a search box on the dark band for the student who knows the name, then one
 * row per region with the region's name large on the left and its cities
 * flowing in columns on the right. Every university is a plain link in the
 * server-rendered HTML (only the search box needs JavaScript), so this page
 * is also what lets search engines reach all of them in one click.
 */

const TITLE = "All University GPA Calculators";
const DESCRIPTION =
  "Every university GPA and CGPA calculator on SetGPA, listed by region and city. Each one uses that university's own grade table.";

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: routes.universities(),
});

export const revalidate = 3600;

type CityGroup = { slug: string; name: string; items: UniversityListItem[] };

const regionId = (region: Region) => `region-${region.toLowerCase().replace(/\s+/g, "-")}`;
const regionLabel = (region: Region) => (region === "Other" ? "Other places" : region);

export default async function AllUniversitiesPage() {
  const universities = await getAllUniversitiesForSearch();

  // region -> cities (A to Z) -> universities, all in a stable order.
  const grouped = new Map<Region, Map<string, CityGroup>>();
  for (const university of universities) {
    const region = getRegion(university.citySlug);
    const cities = grouped.get(region) ?? new Map<string, CityGroup>();
    const city = cities.get(university.citySlug) ?? {
      slug: university.citySlug,
      name: university.cityName,
      items: [],
    };
    city.items.push(university);
    cities.set(university.citySlug, city);
    grouped.set(region, cities);
  }
  const regions = REGION_ORDER.filter((region) => grouped.has(region)).map((region) => {
    const cities = [...(grouped.get(region) ?? new Map<string, CityGroup>()).values()].sort((a, b) =>
      a.name.localeCompare(b.name),
    );
    return { region, cities, count: cities.reduce((sum, city) => sum + city.items.length, 0) };
  });

  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          type: "CollectionPage",
          name: TITLE,
          description: DESCRIPTION,
          path: routes.universities(),
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: routes.home() },
          { name: "Universities", path: routes.universities() },
        ])}
      />

      {/* ---------- Band: find yours ---------- */}
      <GuideHeroBand tone="brand" glyph={String(universities.length)}>
        <Container className="relative z-10 pb-12 pt-6 sm:pb-16 sm:pt-10 lg:pb-20 lg:pt-12">
          <Breadcrumbs
            onDark
            items={[
              { label: footerContent.homeLabel, href: routes.home() },
              { label: "Universities", href: routes.universities() },
            ]}
          />
          <h1 className="mt-6 max-w-3xl text-[2.4rem] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#fbf6ea] sm:text-6xl">
            Find your university&rsquo;s GPA calculator
          </h1>
          <p className="mt-4 max-w-xl text-[1.05rem] leading-relaxed text-[#fbf6ea]/85 sm:text-lg">
            {universities.length} universities, each with its own grade table. Type a name or a city, or browse
            the list below.
          </p>

          <div className="mt-7 max-w-xl rounded-2xl bg-white p-3 shadow-elevation-3 sm:p-4">
            <UniversitySearch universities={universities} context="directory" placeholder="Type a university or city" />
          </div>

          <nav aria-label="Jump to a region" className="mt-7 flex flex-wrap gap-2">
            {regions.map(({ region, count }) => (
              <a
                key={region}
                href={`#${regionId(region)}`}
                className="inline-flex min-h-10 items-center gap-2 rounded-full bg-white/10 px-4 text-sm font-semibold text-[#fbf6ea] ring-1 ring-white/25 transition-colors hover:bg-marker-300 hover:text-ink-900 hover:ring-marker-300"
              >
                {regionLabel(region)}
                <span className="opacity-70">{count}</span>
              </a>
            ))}
          </nav>
        </Container>
      </GuideHeroBand>

      {/* ---------- The index: one row per region ---------- */}
      <div className="pb-6 pt-4 sm:pt-8">
        {regions.map(({ region, cities, count }, index) => (
          <section
            key={region}
            id={regionId(region)}
            aria-labelledby={`${regionId(region)}-heading`}
            className={`scroll-mt-20 ${index % 2 === 1 ? "bg-white/60" : ""}`}
          >
            <Container className="grid gap-6 py-10 sm:py-14 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-12">
              <div className="lg:sticky lg:top-24 lg:self-start">
                <h2
                  id={`${regionId(region)}-heading`}
                  className="text-[2rem] font-extrabold leading-none tracking-[-0.03em] text-ink-900 sm:text-5xl"
                >
                  {regionLabel(region)}
                </h2>
                <p className="mt-2 text-base text-ink-700">
                  <span className="font-bold text-brand-800">{count}</span>{" "}
                  {count === 1 ? "university" : "universities"} in {cities.length}{" "}
                  {cities.length === 1 ? "city" : "cities"}
                </p>
              </div>

              <div className="columns-1 gap-x-10 sm:columns-2 xl:columns-3">
                {cities.map((city) => (
                  <div key={city.slug} className="mb-8 break-inside-avoid">
                    <h3 className="flex items-baseline justify-between gap-3 border-b-2 border-ink-900 pb-1.5">
                      <Link
                        href={routes.city(city.slug)}
                        className="text-lg font-extrabold tracking-tight text-ink-900 hover:text-brand-700"
                      >
                        {city.name}
                      </Link>
                      <span className="text-sm font-semibold text-ink-700">{city.items.length}</span>
                    </h3>
                    <ul>
                      {city.items.map((university) => (
                        <li key={university.id} className="border-b border-ink-900/10">
                          <Link
                            href={routes.university(university.citySlug, university.slug)}
                            className="group block min-h-12 py-2.5 transition-colors hover:bg-marker-200/70"
                          >
                            <span className="block text-base font-semibold leading-snug text-ink-900 group-hover:text-brand-800">
                              {university.shortName ?? university.name}
                            </span>
                            {university.shortName && university.shortName !== university.name && (
                              <span className="block text-sm leading-snug text-ink-700">{university.name}</span>
                            )}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Container>
          </section>
        ))}
      </div>

      <Container className="pb-12 sm:pb-16">
        <WhatsAppContact message={generalFeedbackMessage()} />
      </Container>
    </>
  );
}
