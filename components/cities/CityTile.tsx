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
      className="group flex min-h-14 items-center gap-2.5 border-b border-ink-900/15 py-2 transition-colors hover:bg-marker-200/70 sm:min-h-16 sm:gap-4 sm:py-3"
    >
      <span
        aria-hidden="true"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-[family-name:var(--font-display)] text-base font-extrabold text-white sm:h-12 sm:w-12 sm:rounded-xl sm:text-xl"
        style={{ backgroundImage: `linear-gradient(135deg, ${theme.from}, ${theme.to})` }}
      >
        {city.name.charAt(0)}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[15px] font-extrabold tracking-tight text-ink-900 sm:text-lg">{city.name}</span>
        <span className="block truncate text-xs text-ink-700 sm:text-sm">
          {count} {count === 1 ? "university" : "universities"}
          <span className="hidden sm:inline">, {getRegion(city.slug)}</span>
        </span>
      </span>
      <span
        aria-hidden="true"
        className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink-900/20 sm:flex text-sm font-semibold text-ink-900 transition-all duration-200 group-hover:border-brand-600 group-hover:bg-brand-600 group-hover:text-white"
      >
        &rarr;
      </span>
    </Link>
  );
}
