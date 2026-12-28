import Link from "next/link";
import type { ReactNode } from "react";

import { Container } from "@/components/ui/Container";
import {
  ENTRY_TESTS,
  FIELD_GROUPS,
  QS_RANKING,
  THE_ALSO_801_1000,
  THE_RANKING,
  TOP_UNIVERSITIES,
} from "@/data/pakistan-universities";
import type { getUniversityDirectoryFacts } from "@/lib/queries/universities";
import { getRegion } from "@/lib/regions";
import { routes } from "@/lib/routes";

/**
 * The written part of /universities about Pakistan: who is ranked, how the
 * directory splits by sector and field, and which entry test leads where.
 * Laid out like the region rows above it, with the heading on the left.
 *
 * Server Component: every link and number is in the HTML.
 */

type Facts = Awaited<ReturnType<typeof getUniversityDirectoryFacts>>;

/** Ranked rows shown before "Show all" is pressed. */
const FIRST_ROWS = 8;

const textLink = "font-semibold text-brand-700 underline underline-offset-4 hover:text-brand-900";

export function PakistanGuide({ universities }: { universities: Facts }) {
  const pakistan = universities.filter((u) => getRegion(u.citySlug) !== "Uganda");
  const inDirectory = new Map(pakistan.map((u) => [`${u.citySlug}/${u.slug}`, u]));

  return (
    <>
      <TopUniversities inDirectory={inDirectory} />
      <ByField universities={pakistan} />
      <EntryTests />
    </>
  );
}

function Row({
  id,
  heading,
  intro,
  tinted = false,
  children,
}: {
  id: string;
  heading: string;
  intro: ReactNode;
  tinted?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`scroll-mt-20 ${tinted ? "bg-white/60" : ""}`}>
      <Container className="grid gap-5 py-8 sm:py-14 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-12">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <h2 id={`${id}-heading`} className="text-2xl font-extrabold leading-tight tracking-[-0.02em] text-ink-900 sm:text-4xl">
            {heading}
          </h2>
          <div className="mt-3 max-w-xl space-y-3 text-[15px] leading-relaxed text-ink-700">{intro}</div>
        </div>
        <div className="min-w-0">{children}</div>
      </Container>
    </section>
  );
}

function TopUniversities({ inDirectory }: { inDirectory: Map<string, Facts[number]> }) {
  const name = (key: string, label: string) =>
    inDirectory.has(key) ? (
      <Link href={`${routes.universities()}/${key}`} className="hover:text-brand-800 hover:underline hover:underline-offset-4">
        {label}
      </Link>
    ) : (
      label
    );

  return (
    <Row
      id="top-universities"
      heading="Top universities in Pakistan"
      tinted
      intro={
        <>
          <p>
            These are the {TOP_UNIVERSITIES.length} Pakistani universities in {QS_RANKING.name}, with their place in
            Times Higher Education (THE) 2027. Tap a name to open its GPA calculator.
          </p>
          <p>A ranking scores a whole university. Also compare your own subject, the fees and the city.</p>
        </>
      }
    >
      <div className="group/ranks">
        {/* A checkbox, so "Show all" works without JavaScript and every row is in the HTML. */}
        <input type="checkbox" id="all-ranked" className="peer sr-only" />
      <div className="overflow-hidden rounded-2xl border border-ink-900/10 bg-white shadow-elevation-1">
        <table className="w-full text-left">
          <caption className="sr-only">Pakistani universities in the QS and Times Higher Education 2027 rankings</caption>
          <thead className="bg-brand-800 text-sm text-white">
            <tr>
              <th scope="col" className="w-[5.5rem] px-3 py-3 font-semibold sm:w-32 sm:px-5">
                QS 2027
              </th>
              <th scope="col" className="px-2 py-3 font-semibold sm:px-4">
                University
              </th>
              <th scope="col" className="w-[5.5rem] px-3 py-3 text-right font-semibold sm:w-32 sm:px-5">
                THE 2027
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-900/8">
            {TOP_UNIVERSITIES.map((university, index) => (
              <tr
                key={university.key}
                className={`transition-colors hover:bg-marker-200/50 ${
                  index < FIRST_ROWS ? "" : "hidden group-has-[:checked]/ranks:table-row"
                }`}
              >
                <td className="whitespace-nowrap px-3 py-2.5 text-sm font-extrabold tabular-nums text-brand-800 sm:px-5 sm:text-lg">
                  {university.qs}
                </td>
                <th scope="row" className="px-2 py-2.5 text-sm font-semibold leading-snug text-ink-900 sm:px-4 sm:text-base">
                  {name(university.key, university.name)}
                </th>
                <td className="whitespace-nowrap px-3 py-2.5 text-right text-xs tabular-nums text-ink-700 sm:px-5 sm:text-sm">
                  {university.the ?? "Not listed"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
        <label
          htmlFor="all-ranked"
          className="mt-3 flex min-h-11 w-full cursor-pointer items-center justify-center rounded-full border-2 border-ink-900 bg-white px-5 text-sm font-bold text-ink-900 transition-colors hover:bg-marker-300 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-600"
        >
          <span className="group-has-[:checked]/ranks:hidden">Show all {TOP_UNIVERSITIES.length} universities</span>
          <span className="hidden group-has-[:checked]/ranks:inline">Show fewer</span>
        </label>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-ink-700">
        THE also places these in its 801–1000 band:{" "}
        {THE_ALSO_801_1000.map((university, i) => (
          <span key={university.name} className="font-semibold text-ink-900">
            {name(university.key, university.name)}
            {i < THE_ALSO_801_1000.length - 1 ? ", " : "."}
          </span>
        ))}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-ink-700">
        An “=” means a shared place. Sources:{" "}
        <a href={QS_RANKING.href} target="_blank" rel="noopener noreferrer" className={textLink}>
          QS, published {QS_RANKING.published}
        </a>{" "}
        and{" "}
        <a href={THE_RANKING.href} target="_blank" rel="noopener noreferrer" className={textLink}>
          THE, published {THE_RANKING.published}
        </a>
        .
      </p>
    </Row>
  );
}

function ByField({ universities }: { universities: Facts }) {
  const total = universities.length;
  const publicCount = universities.filter((u) => u.sector === "Public").length;
  const privateCount = universities.filter((u) => u.sector === "Private").length;
  const cities = new Set(universities.map((u) => u.citySlug)).size;

  const groups = FIELD_GROUPS.map((group) => ({
    label: group.label,
    items: universities.filter((u) => group.types.includes(u.universityType ?? "")),
  })).filter((group) => group.items.length > 0);
  const others = total - groups.reduce((sum, group) => sum + group.items.length, 0);
  const largest = Math.max(others, ...groups.map((group) => group.items.length));

  const bar = (label: string, count: number, expandable: boolean) => (
    <span className="grid grid-cols-[minmax(0,1fr)_2.5rem_1rem] items-center gap-x-3 gap-y-1.5 sm:grid-cols-[13rem_minmax(0,1fr)_2.5rem_1rem]">
      <span className="text-[15px] font-bold text-ink-900">{label}</span>
      <span className="col-span-3 row-start-2 h-3 overflow-hidden rounded-full bg-ink-900/6 sm:col-span-1 sm:col-start-2 sm:row-start-1">
        <span
          className={`block h-full rounded-full ${expandable ? "bg-brand-600" : "bg-ink-900/25"}`}
          style={{ width: `${(count / largest) * 100}%` }}
        />
      </span>
      <span className="col-start-2 row-start-1 text-right text-[15px] font-extrabold tabular-nums text-ink-900 sm:col-start-3">
        {count}
      </span>
      {expandable && (
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="col-start-3 row-start-1 h-4 w-4 text-ink-700 transition-transform group-open:rotate-180 sm:col-start-4"
        >
          <path d="m3.5 6 4.5 4.5L12.5 6" />
        </svg>
      )}
    </span>
  );

  return (
    <Row
      id="universities-in-pakistan"
      heading="Universities in Pakistan"
      intro={
        <>
          <p>
            The Higher Education Commission (HEC) keeps the{" "}
            <a
              href="https://www.hec.gov.pk/english/universities/pages/recognised.aspx"
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              official list of recognised universities
            </a>
            . Check your university and campus there before you apply.
          </p>
          <p>A BS normally takes four years (eight semesters). An Associate Degree takes two years (four semesters).</p>
          <p>
            SetGPA covers {total} universities and campuses in {cities} Pakistani cities. This is our directory, not a
            count of every university in the country.
          </p>
        </>
      }
    >
      <div className="rounded-2xl border border-ink-900/10 bg-white p-4 shadow-elevation-1 sm:p-6">
        <h3 className="text-base font-extrabold text-ink-900 sm:text-lg">Public and private</h3>
        <div className="mt-3 flex h-4 gap-0.5 overflow-hidden rounded-full" aria-hidden="true">
          <span className="bg-brand-700" style={{ width: `${(publicCount / total) * 100}%` }} />
          <span className="bg-marker-300" style={{ width: `${(privateCount / total) * 100}%` }} />
        </div>
        <p className="mt-2 flex justify-between gap-4 text-sm text-ink-700">
          <span>
            <strong className="text-base text-ink-900">{publicCount}</strong> public
          </span>
          <span>
            <strong className="text-base text-ink-900">{privateCount}</strong> private
          </span>
        </p>

        <h3 className="mt-7 text-base font-extrabold text-ink-900 sm:text-lg">By main field</h3>
        <p className="mt-1 text-sm text-ink-700">Open a field to see its universities. Many also teach other subjects.</p>
        <div className="mt-3 divide-y divide-ink-900/8 border-y border-ink-900/8">
          {groups.map((group) => (
            <details key={group.label} className="group">
              <summary className="cursor-pointer list-none py-3 transition-colors hover:bg-brand-50">
                {bar(group.label, group.items.length, true)}
              </summary>
              <ul className="grid gap-x-6 pb-3 sm:grid-cols-2">
                {group.items.map((u) => (
                  <li key={`${u.citySlug}/${u.slug}`} className="border-t border-ink-900/8">
                    <Link
                      href={routes.university(u.citySlug, u.slug)}
                      className="flex min-h-11 items-center py-2 text-sm font-semibold leading-snug text-ink-900 transition-colors hover:bg-marker-200/70 hover:text-brand-800"
                    >
                      {u.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          ))}
          <div className="py-3">{bar("General, arts and other", others, false)}</div>
        </div>
      </div>
    </Row>
  );
}

function EntryTests() {
  return (
    <Row
      id="entry-tests"
      heading="Which entry test do you need?"
      tinted
      intro={
        <p>
          Many universities set their own test or admit on marks, so read the admissions page before you apply. These are
          the tests students ask about most.
        </p>
      }
    >
      <dl className="divide-y divide-ink-900/8 overflow-hidden rounded-2xl border border-ink-900/10 bg-white shadow-elevation-1">
        {ENTRY_TESTS.map((test) => (
          <div key={test.name} className="grid gap-1 px-4 py-4 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-5 sm:px-6 sm:py-5">
            <dt className="text-lg font-extrabold text-brand-800">{test.name}</dt>
            <dd>
              <p className="text-[15px] leading-relaxed text-ink-900">{test.usedFor}</p>
              <p className="mt-1 text-sm text-ink-700">
                Official page:{" "}
                <a href={test.source.href} target="_blank" rel="noopener noreferrer" className={textLink}>
                  {test.source.label}
                </a>
              </p>
            </dd>
          </div>
        ))}
      </dl>
    </Row>
  );
}
