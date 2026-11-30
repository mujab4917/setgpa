import type { Metadata } from "next";
import Link from "next/link";

import { WhatsAppContact } from "@/components/feedback/WhatsAppContact";
import { GuideHeroBand } from "@/components/guides/GuideHeroBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { FocusSections } from "@/components/universities/FocusSections";
import { UniversityFaq } from "@/components/universities/UniversityFaq";
import { UniversitySearch } from "@/components/universities/UniversitySearch";
import { footerContent } from "@/data/site-content";
import type { FocusSection } from "@/data/focus-pages";
import type { FaqItem } from "@/lib/seo/faq";
import { getAllUniversitiesForSearch, getAllUniversitiesWithGrading } from "@/lib/queries/universities";
import { getRegion, REGION_ORDER, type Region } from "@/lib/regions";
import { routes } from "@/lib/routes";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo/schema";
import { directoryStats } from "@/lib/seo/university-insights";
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

const TITLE = "University GPA Calculator for Pakistan and Uganda";
const DESCRIPTION =
  "Free GPA and CGPA calculators for 120+ universities in Pakistan and Uganda. Find yours by name or city; each uses that university's own grade table.";

/**
 * The calculators people search for by name (Search Console, 3 months to 28 Nov
 * 2026), written the way they type them. Shown only when the university is in
 * the database, so a link can never point at a page that does not exist.
 */
const MOST_USED: Array<{ key: string; label: string }> = [
  { key: "islamabad/nust", label: "NUST GPA calculator" },
  { key: "lahore/uet-lahore", label: "UET Lahore GPA calculator" },
  { key: "lahore/gcu-lahore", label: "GCU Lahore GPA calculator" },
  { key: "karachi/university-of-karachi", label: "Karachi University (KU) GPA calculator" },
  { key: "lahore/university-of-lahore", label: "UOL GPA calculator" },
  { key: "sargodha/university-of-sargodha", label: "UOS GPA calculator" },
  { key: "gujrat/university-of-gujrat", label: "UOG GPA calculator" },
  { key: "lahore/punjab-university", label: "Punjab University GPA calculator" },
  { key: "islamabad/iiui", label: "IIUI GPA calculator" },
  { key: "kampala/makerere-university", label: "Makerere University GPA calculator" },
];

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
  const [universities, graded] = await Promise.all([getAllUniversitiesForSearch(), getAllUniversitiesWithGrading()]);
  const stats = directoryStats(graded);
  const cityCount = new Set(universities.map((u) => u.citySlug)).size;
  const mostUsed = MOST_USED.filter((item) => universities.some((u) => `${u.citySlug}/${u.slug}` === item.key));
  const { sections, faq } = buildDirectoryContent(stats, universities.length, cityCount);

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
            University GPA calculator: find yours
          </h1>
          <p className="mt-4 max-w-xl text-[1.05rem] leading-relaxed text-[#fbf6ea]/85 sm:text-lg">
            {universities.length} universities in Pakistan and Uganda, each with its own grade table. Type a name
            or a city, or browse the list below.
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

      {/* ---------- Most used: the exact names people search for ---------- */}
      {mostUsed.length > 0 && (
        <Container className="pt-9 sm:pt-12">
          <h2 className="text-xl font-extrabold tracking-tight text-ink-900 sm:text-2xl">Most used calculators</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {mostUsed.map((item) => {
              const [citySlug, slug] = item.key.split("/");
              return (
                <li key={item.key}>
                  <Link
                    href={routes.university(citySlug, slug)}
                    className="inline-flex min-h-11 items-center rounded-full border-2 border-ink-900 bg-white px-4 text-[15px] font-bold text-ink-900 transition-colors hover:bg-marker-300"
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      )}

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

      {/* ---------- Written content: facts worked out from the grade tables ---------- */}
      <Container className="pb-2">
        <div className="max-w-3xl">
          <FocusSections sections={sections} idPrefix="directory" />
          <UniversityFaq items={faq} />
        </div>
      </Container>

      <Container className="pb-12 sm:pb-16">
        <WhatsAppContact className="mt-12" message={generalFeedbackMessage()} />
      </Container>
    </>
  );
}

type DirectoryStats = ReturnType<typeof directoryStats>;

/** Written sections and FAQ for the page, with every number taken from the database. */
function buildDirectoryContent(
  stats: DirectoryStats,
  total: number,
  cities: number,
): { sections: FocusSection[]; faq: FaqItem[] } {
  const bPlus = stats.bPlus;
  const bPlusTotal = bPlus.reduce((sum, v) => sum + v.count, 0);
  const otherScales = stats.scales.filter((scale) => scale !== 4);
  const unverified = total - stats.verified;

  const sections: FocusSection[] = [
    {
      id: "how-to-find",
      heading: "How to find your university's GPA calculator",
      paragraphs: [
        `This is the full list of university GPA calculators on SetGPA: ${total} universities in ${cities} cities. Each one is a GPA calculator and a CGPA calculator built on that university's own grade table, because there is no single grade table that every university uses.`,
        "Type your university's name, its short name (NUST, UET, GCU, UOL) or your city into the search box at the top and open the result. Or find your region in the list and pick your university from its city.",
      ],
    },
    {
      id: "why-tables-differ",
      heading: "Why every university needs its own grade table",
      paragraphs: [
        `The same letter is not worth the same everywhere. Of the ${bPlusTotal} universities on this site that grade out of 4.00 and give a B+, ${bPlus
          .slice(0, 3)
          .map((v) => `${v.count} give it ${v.points.toFixed(2)}`)
          .join(", ")}${bPlus.length > 3 ? ", and the rest use other values" : ""}.`,
        `An A is worth the full 4.00 at ${stats.aFull} universities here and less at ${stats.aLower} of them, and ${stats.withoutMinus} of the ${total} universities have no minus grades at all. A generic calculator has to pick one table, so for many students it gives a slightly wrong GPA. These calculators use your university's table instead.`,
      ],
      table: {
        caption: "What a B+ is worth at universities on a 4.00 scale",
        head: ["B+ is worth", "Universities", "Examples"],
        rows: bPlus.slice(0, 5).map((v) => [
          v.points.toFixed(2),
          String(v.count),
          v.examples.slice(0, 2).join(", ") + (v.examples.length > 2 ? `, +${v.examples.length - 2}` : ""),
        ]),
      },
    },
    {
      id: "scales",
      heading: "4.00 and 5.00 grade scales",
      paragraphs: [
        otherScales.length > 0
          ? `${stats.scale4Count} of the ${total} universities grade out of 4.00. The other ${total - stats.scale4Count} (in Uganda) grade out of ${otherScales
              .map((scale) => scale.toFixed(2))
              .join(" and ")}, so a 4.00 calculator would cap their results and give most grades the wrong points. The calculators on this site read the scale from each university's own table.`
          : `All ${total} universities grade out of 4.00.`,
        "If you only need to turn a CGPA out of 10 into a percentage, or work out a CGPA from your SGPAs, the guides cover those with free converters.",
      ],
      links: [
        { label: "CGPA to percentage", href: routes.cgpaToPercentage() },
        { label: "SGPA to CGPA", href: routes.sgpaToCgpa() },
        { label: "GPA vs CGPA", href: routes.gpaVsCgpa() },
      ],
    },
    {
      id: "how-we-check",
      heading: "How reliable are the grade tables?",
      paragraphs: [
        `${stats.verified} of the ${total} tables have been checked against a source the university publishes, and the page says which. The other ${unverified} follow the pattern published for that university where one was found, or the closest documented pattern, and say that they have not been checked against a handbook yet. Only ${stats.withBands} tables have marks ranges recorded, which is what lets those pages fill in a grade from your marks.`,
        "These are independent student tools, not university services. If your table differs from your handbook, tell us on WhatsApp and we will correct it.",
      ],
    },
  ];

  const faq: FaqItem[] = [
    {
      question: "Which universities have a GPA calculator on SetGPA?",
      answer: `${total} universities in ${cities} cities across Pakistan and Uganda, from NUST, UET and GCU to Makerere University in Kampala. The full list is on this page, grouped by region and city.`,
    },
    {
      question: "How do I find my university's GPA calculator?",
      answer:
        "Type your university's name, its short name or your city into the search box at the top of this page and open the result. You can also pick your region and city from the list below the search box.",
    },
    {
      question: "Why can't I use one GPA calculator for every university?",
      answer: `Because universities do not agree on what a letter is worth. A B+ is ${bPlus[0]?.points.toFixed(2)} at ${bPlus[0]?.count} universities here and ${bPlus[1]?.points.toFixed(2)} at ${bPlus[1]?.count}, and some universities have no minus grades at all. A calculator built on your own university's table avoids that.`,
    },
    {
      question: "What GPA scales do the calculators support?",
      answer:
        otherScales.length > 0
          ? `Most universities here use a 4.00 scale. Makerere University in Uganda uses a 5.00 scale, and its calculator is built on that table.`
          : "All the universities here use a 4.00 scale.",
    },
    {
      question: "Are the grade tables official?",
      answer: `No. SetGPA is an independent student project. ${stats.verified} tables have been checked against a source the university publishes and say so on their page; the rest follow the closest documented pattern. Always confirm anything important with your department.`,
    },
    {
      question: "My university or campus is not listed. What can I do?",
      answer:
        "Message us on WhatsApp with the university's name, its city and, if it has more than one campus, which one you study at. We check its grade table and add it.",
    },
    {
      question: "Are the university GPA calculators free?",
      answer: "Yes. They are free, need no account, and nothing you enter is saved or shared.",
    },
  ];

  return { sections, faq };
}
