import type { Metadata } from "next";
import Link from "next/link";

import { CityDirectory } from "@/components/cities/CityDirectory";
import { WhatsAppContact } from "@/components/feedback/WhatsAppContact";
import { GuideHeroBand } from "@/components/guides/GuideHeroBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { FocusSections } from "@/components/universities/FocusSections";
import { UniversityFaq } from "@/components/universities/UniversityFaq";
import type { FocusSection } from "@/data/focus-pages";
import { citiesPageContent, footerContent } from "@/data/site-content";
import { getActiveCities } from "@/lib/queries/cities";
import { getRegion, REGION_ORDER } from "@/lib/regions";
import { routes } from "@/lib/routes";
import type { FaqItem } from "@/lib/seo/faq";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo/schema";
import { generalFeedbackMessage } from "@/lib/whatsapp";
import type { CityListItem } from "@/types/domain";

/**
 * ALL CITIES PAGE -> /cities
 *
 * The homepage shows only the largest few cities so it stays short. This page
 * is the full list, with search, a province filter and a sort. Below the list
 * is written content and a FAQ whose numbers come from the database, so they
 * can never drift from the list above them.
 */

export const metadata: Metadata = buildPageMetadata({
  title: citiesPageContent.metaTitle,
  description: citiesPageContent.metaDescription,
  path: routes.cities(),
});

export const revalidate = 3600;

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export default async function CitiesPage() {
  const cities = await getActiveCities();
  const totalUniversities = cities.reduce((sum, city) => sum + city.universityCount, 0);
  const { sections, faq, biggest } = buildCitiesContent(cities, totalUniversities);

  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          type: "CollectionPage",
          name: "GPA calculator by city",
          description: citiesPageContent.metaDescription,
          path: routes.cities(),
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: routes.home() },
          { name: citiesPageContent.heading, path: routes.cities() },
        ])}
      />

      {/* ---------- Band ---------- */}
      <GuideHeroBand tone="cream" glyph={String(cities.length)}>
        <Container className="relative z-10 pb-8 pt-5 sm:pb-16 sm:pt-10 lg:pb-20 lg:pt-12">
          <Breadcrumbs
            onDark
            items={[
              { label: footerContent.homeLabel, href: routes.home() },
              { label: citiesPageContent.heading, href: routes.cities() },
            ]}
          />
          <h1 className="mt-4 max-w-3xl text-[1.85rem] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#fbf6ea] sm:mt-6 sm:text-6xl sm:leading-[1.02]">
            GPA calculator by city
          </h1>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#fbf6ea]/85 sm:mt-4 sm:text-lg">
            {citiesPageContent.intro}
          </p>

          <dl className="mt-5 flex gap-6 border-t border-white/20 pt-4 sm:mt-8 sm:gap-9 sm:pt-6">
            {[
              [String(cities.length), "cities"],
              [String(totalUniversities), "universities"],
              ["Free", "no account"],
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd className="text-2xl font-extrabold tracking-tight text-marker-300 sm:text-4xl">{value}</dd>
                <dd className="text-sm text-white/75">{label}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </GuideHeroBand>

      {/* ---------- Biggest cities, then the full list ---------- */}
      {biggest.length > 0 && (
        <Container className="pt-6 sm:pt-12">
          <h2 className="text-lg font-extrabold tracking-tight text-ink-900 sm:text-2xl">Cities with the most universities</h2>
          <ul className="-mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
            {biggest.map((city) => (
              <li key={city.id}>
                <Link
                  href={routes.city(city.slug)}
                  className="inline-flex min-h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border-2 border-ink-900 bg-white px-3.5 text-sm font-bold text-ink-900 transition-colors hover:bg-marker-300 sm:min-h-11 sm:px-4 sm:text-[15px]"
                >
                  {city.name}
                  <span className="text-sm font-semibold text-ink-700">{city.universityCount}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      )}

      <Container className="pb-4 pt-8 sm:pt-10">
        <CityDirectory cities={cities} />
        <p className="mt-8 text-sm text-ink-700">
          Looking for a university by name?{" "}
          <Link href={routes.universities()} className="font-semibold text-brand-700 underline underline-offset-4">
            See every university in one list
          </Link>
          .
        </p>
      </Container>

      {/* ---------- Written content and FAQ ---------- */}
      <Container className="pb-2">
        <div className="max-w-3xl">
          <FocusSections sections={sections} idPrefix="cities" />
          <UniversityFaq items={faq} />
        </div>
      </Container>

      {/* The payoff for reaching the bottom of the page: a clear, friendly
          place to land if a city or university is still missing. */}
      <Container className="py-14">
        <WhatsAppContact message={generalFeedbackMessage()} />
      </Container>
    </>
  );
}

/** Written sections and FAQ, with every number worked out from the city list. */
function buildCitiesContent(
  cities: CityListItem[],
  total: number,
): { sections: FocusSection[]; faq: FaqItem[]; biggest: CityListItem[] } {
  const withUniversities = cities.filter((city) => city.universityCount > 0);
  const biggest = [...withUniversities]
    .sort((a, b) => b.universityCount - a.universityCount || a.name.localeCompare(b.name))
    .slice(0, 6);
  const single = withUniversities.filter((city) => city.universityCount === 1).length;

  const byRegion = new Map<string, { cities: number; universities: number }>();
  for (const city of withUniversities) {
    const region = getRegion(city.slug);
    const row = byRegion.get(region) ?? { cities: 0, universities: 0 };
    row.cities += 1;
    row.universities += city.universityCount;
    byRegion.set(region, row);
  }
  const regionRows = REGION_ORDER.filter((region) => byRegion.has(region)).map((region) => {
    const row = byRegion.get(region)!;
    return [region === "Other" ? "Other places" : region, String(row.cities), String(row.universities)];
  });

  const top3 = biggest.slice(0, 3);
  const topNames = top3.map((c) => `${c.name} (${c.universityCount})`).join(", ");

  const sections: FocusSection[] = [
    {
      id: "how-it-works",
      heading: "How the city pages work",
      paragraphs: [
        `SetGPA has GPA and CGPA calculators for ${total} universities in ${withUniversities.length} cities. Each city page lists the universities in that city, and each university has its own calculator built on its own grade table, because universities do not share one.`,
        `The largest cities are ${topNames}. ${
          single > 0
            ? `${plural(single, "city has", "cities have")} a single university, so its page lists just that one.`
            : ""
        }`.trim(),
      ],
    },
    {
      id: "by-region",
      heading: "GPA calculators by province and region",
      paragraphs: [
        "The cities are grouped by province, so you can filter the list above by Punjab, Sindh, Khyber Pakhtunkhwa and the other regions. The table shows how many cities and universities each region has.",
      ],
      table: {
        caption: "Cities and universities by region",
        head: ["Region", "Cities", "Universities"],
        rows: regionRows,
      },
    },
    {
      id: "pick-your-city",
      heading: "Pick your city, then your university",
      paragraphs: [
        "Open your city to see its universities, then your own university to get its calculator, grade table and the formula it uses. If you already know your university's name, the all universities page has a search box that takes you straight there.",
      ],
      links: [
        { label: "All universities", href: routes.universities() },
        { label: "Target GPA calculator", href: routes.targetPlanner() },
        { label: "How to calculate GPA", href: routes.howToCalculateGpa() },
      ],
    },
  ];

  const faq: FaqItem[] = [
    {
      question: "Which cities have a GPA calculator on SetGPA?",
      answer: `${withUniversities.length} cities across Pakistan and Uganda, with ${total} universities between them. The biggest are ${topNames}. The full list is on this page and can be filtered by province.`,
    },
    {
      question: "How do I find the GPA calculator for my city?",
      answer:
        "Type your city into the search box above the list, or filter by province, then open your city to see its universities. Each university in the list has its own GPA and CGPA calculator.",
    },
    {
      question: "Why are the calculators listed by city?",
      answer:
        "Students usually know the city their campus is in, and the same university name can exist in more than one city. Starting from the city makes sure you open the calculator for the right campus.",
    },
    {
      question: "My city is not on the list. What can I do?",
      answer:
        "Message us on WhatsApp with your university's name, its city and campus. We check its grade table and add it, and the city appears here once it has a university.",
    },
    {
      question: "Do all universities in a city use the same grade table?",
      answer:
        "No. Universities in the same city often use different tables, so each one has its own calculator. Open your own university rather than another one in the same city.",
    },
    {
      question: "Are the city GPA calculators free?",
      answer: "Yes. They are free, need no account, and nothing you enter is saved or shared.",
    },
  ];

  return { sections, faq, biggest };
}
