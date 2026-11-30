import Link from "next/link";

import { routes } from "@/lib/routes";
import type { UniversityListItem } from "@/types/domain";

/**
 * "More university GPA calculators": links to universities in OTHER cities,
 * shown below the same-city list on a university page. Students compare
 * universities across cities, and these links also mean every university page
 * is linked from pages outside its own city. The universities are chosen in
 * lib/universities/cross-links.ts. Server Component.
 */
export function MoreUniversities({ universities }: { universities: UniversityListItem[] }) {
  if (universities.length === 0) return null;

  return (
    <section aria-labelledby="more-universities-heading" className="mt-10 sm:mt-12">
      <h2 id="more-universities-heading" className="text-xl font-bold text-ink-900 sm:text-2xl">
        More university GPA calculators
      </h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {universities.map((university) => (
          <li key={university.id}>
            <Link
              href={routes.university(university.citySlug, university.slug)}
              className="flex h-full min-h-16 flex-col justify-center rounded-2xl border border-ink-900/10 bg-white px-4 py-3 transition-colors hover:border-brand-400"
            >
              <span className="font-semibold leading-snug text-ink-900">
                {university.shortName ?? university.name}
              </span>
              <span className="mt-0.5 text-sm text-ink-700">
                {university.cityName}
                {university.campus ? `, ${university.campus}` : ""}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href={routes.universities()}
        className="mt-4 inline-flex min-h-10 items-center text-sm font-semibold text-brand-700 underline underline-offset-4 hover:text-brand-900"
      >
        See all universities
      </Link>
    </section>
  );
}
