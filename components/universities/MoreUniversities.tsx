import Link from "next/link";

import { routes } from "@/lib/routes";
import type { UniversityListItem } from "@/types/domain";

/**
 * "More university GPA calculators": links to universities in OTHER cities,
 * shown below the same-city list on a university page. Students compare
 * universities across cities, and these links also mean every university page
 * is linked from pages outside its own city. The universities are chosen in
 * lib/universities/cross-links.ts.
 *
 * Deliberately quiet: one dark panel with plain links, so it reads as a
 * sign-off at the end of the page and does not compete with the calculator.
 * Server Component.
 */
export function MoreUniversities({ universities }: { universities: UniversityListItem[] }) {
  if (universities.length === 0) return null;

  return (
    <section
      aria-labelledby="more-universities-heading"
      className="mt-10 rounded-[1.75rem] bg-brand-800 px-5 py-7 text-[#fbf6ea] sm:mt-12 sm:px-9 sm:py-9"
    >
      <h2 id="more-universities-heading" className="text-2xl font-extrabold tracking-tight sm:text-3xl">
        More university GPA calculators
      </h2>
      <p className="mt-1.5 max-w-xl text-sm text-[#fbf6ea]/75 sm:text-base">
        Studying somewhere else, or comparing grade tables? Open another university.
      </p>

      <ul className="mt-5 grid gap-x-10 sm:grid-cols-2">
        {universities.map((university) => (
          <li key={university.id} className="border-b border-white/15">
            <Link
              href={routes.university(university.citySlug, university.slug)}
              className="group flex min-h-14 items-baseline justify-between gap-4 py-3 transition-colors hover:text-marker-300"
            >
              <span className="font-bold leading-snug">{university.shortName ?? university.name}</span>
              <span className="shrink-0 text-sm text-[#fbf6ea]/65 group-hover:text-marker-300/90">
                {university.cityName}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <Link
        href={routes.universities()}
        className="mt-6 inline-flex min-h-11 items-center rounded-full bg-marker-300 px-6 text-sm font-bold text-ink-900 transition-colors hover:bg-marker-400"
      >
        See all universities
      </Link>
    </section>
  );
}
