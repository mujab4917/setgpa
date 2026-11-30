import Link from "next/link";

import { getCityTheme } from "@/lib/city-theme";
import { getRegion } from "@/lib/regions";
import { routes } from "@/lib/routes";
import type { CityListItem } from "@/types/domain";

/**
 * A city row for the directory: a coloured monogram, the name, and how many
 * universities it holds. A flat row with a hairline under it, not a boxed card,
 * so 25 cities read as a list.
 */
export function CityTile({ city }: { city: CityListItem }) {
  const theme = getCityTheme(city.slug);
  const count = city.universityCount;

  return (
    <Link
      href={routes.city(city.slug)}
      className="group flex min-h-16 items-center gap-4 border-b border-ink-900/15 py-3 transition-colors hover:bg-marker-200/70"
    >
      <span
        aria-hidden="true"
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl font-[family-name:var(--font-display)] text-xl font-extrabold text-white"
        style={{ backgroundImage: `linear-gradient(135deg, ${theme.from}, ${theme.to})` }}
      >
        {city.name.charAt(0)}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-lg font-extrabold tracking-tight text-ink-900">{city.name}</span>
        <span className="block truncate text-sm text-ink-700">
          {count} {count === 1 ? "university" : "universities"}, {getRegion(city.slug)}
        </span>
      </span>
      <span
        aria-hidden="true"
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink-900/20 text-sm font-semibold text-ink-900 transition-all duration-200 group-hover:border-brand-600 group-hover:bg-brand-600 group-hover:text-white"
      >
        &rarr;
      </span>
    </Link>
  );
}
