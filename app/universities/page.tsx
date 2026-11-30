import type { Metadata } from "next";
import Link from "next/link";

import { WhatsAppContact } from "@/components/feedback/WhatsAppContact";
import { PageHero } from "@/components/layout/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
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
 * One plain page that lists every university calculator, grouped by region and
 * city. It exists so that every university page is one click from here, and
 * this page is one click from the footer, the cities page and the home page.
 * Server Component: every link is in the HTML, nothing needs JavaScript.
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

export default async function AllUniversitiesPage() {
  const universities = await getAllUniversitiesForSearch();

  // region -> city -> universities, both levels in a stable order.
  const byRegion = new Map<Region, Map<string, { name: string; items: UniversityListItem[] }>>();
  for (const university of universities) {
    const region = getRegion(university.citySlug);
    const cities = byRegion.get(region) ?? new Map<string, { name: string; items: UniversityListItem[] }>();
    const city = cities.get(university.citySlug) ?? { name: university.cityName, items: [] };
    city.items.push(university);
    cities.set(university.citySlug, city);
    byRegion.set(region, cities);
  }
  const regions = REGION_ORDER.filter((region) => byRegion.has(region));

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

      <PageHero
        compact
        title="All university GPA calculators"
        description={`${universities.length} universities, each with its own grade table. Pick yours, or browse by city.`}
        breadcrumbs={[
          { label: footerContent.homeLabel, href: routes.home() },
          { label: "Universities", href: routes.universities() },
        ]}
      />

      <Container className="py-8 sm:py-12">
        <nav aria-label="Jump to a region" className="flex flex-wrap gap-2 text-sm">
          {regions.map((region) => (
            <a
              key={region}
              href={`#region-${region.toLowerCase().replace(/\s+/g, "-")}`}
              className="rounded-full border border-ink-900/15 bg-white px-4 py-2 font-semibold text-ink-900 transition-colors hover:border-ink-900 hover:bg-marker-300"
            >
              {region}
            </a>
          ))}
        </nav>

        {regions.map((region) => {
          const cityMap = byRegion.get(region) ?? new Map<string, { name: string; items: UniversityListItem[] }>();
          const cities = [...cityMap.entries()].sort((a, b) =>
            a[1].name.localeCompare(b[1].name),
          );
          const count = cities.reduce((sum, [, city]) => sum + city.items.length, 0);
          const id = `region-${region.toLowerCase().replace(/\s+/g, "-")}`;
          return (
            <section key={region} id={id} aria-labelledby={`${id}-heading`} className="mt-10 scroll-mt-24 sm:mt-14">
              <h2 id={`${id}-heading`} className="text-xl font-extrabold text-ink-900 sm:text-3xl">
                {region === "Other" ? "Other places" : region}{" "}
                <span className="text-base font-semibold text-ink-700">
                  ({count} {count === 1 ? "university" : "universities"})
                </span>
              </h2>

              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {cities.map(([citySlug, city]) => (
                  <div key={citySlug} className="rounded-2xl border border-ink-900/10 bg-white p-4 sm:p-5">
                    <h3 className="text-lg font-bold text-ink-900">
                      <Link href={routes.city(citySlug)} className="hover:text-brand-700">
                        {city.name}
                      </Link>
                    </h3>
                    <ul className="mt-2 divide-y divide-ink-900/8">
                      {city.items.map((university) => (
                        <li key={university.id}>
                          <Link
                            href={routes.university(university.citySlug, university.slug)}
                            className="block min-h-11 py-2 text-[15px] font-medium leading-snug text-ink-900 hover:text-brand-700"
                          >
                            {university.shortName ?? university.name}
                            {university.campus && university.campus !== university.name ? (
                              <span className="block text-xs font-normal text-ink-700">{university.campus}</span>
                            ) : null}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          );
        })}

        <WhatsAppContact className="mt-12 sm:mt-16" message={generalFeedbackMessage()} />
      </Container>
    </>
  );
}
