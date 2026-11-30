import Link from "next/link";

import { GuideCover } from "@/components/guides/GuideCover";
import { getSummary } from "@/data/guide-index";

/** "Keep reading": up to three other guides, as small cards. */
export function RelatedGuides({ hrefs }: { hrefs: string[] }) {
  const items = hrefs.map(getSummary).filter((g): g is NonNullable<typeof g> => Boolean(g));
  if (items.length === 0) return null;
  return (
    <section aria-labelledby="related-heading" className="mt-10 sm:mt-14">
      <h2 id="related-heading" className="font-serif text-[1.4rem] font-semibold text-ink-900 sm:text-[2.1rem]">
        Keep reading
      </h2>
      <ul className="-mx-4 mt-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:mt-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0">
        {items.map((g) => (
          <li key={g.href} className="w-60 shrink-0 snap-start sm:w-auto">
            <Link
              href={g.href}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink-900/10 bg-white transition-colors hover:border-brand-400"
            >
              <GuideCover cover={g.cover} className="h-24 sm:h-36" />
              <span className="p-3 font-serif text-base font-semibold leading-snug sm:p-4 sm:text-lg text-ink-900 group-hover:text-brand-700">
                {g.title}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
