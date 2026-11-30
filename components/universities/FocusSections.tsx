import Link from "next/link";

import { ResponsiveDetails } from "@/components/ui/ResponsiveDetails";
import type { FocusSection } from "@/data/focus-pages";

/**
 * Extra written sections for the priority pages in data/focus-pages.ts: a
 * heading, a few short paragraphs and, where it helps, a small table, links to
 * related pages and a link to the source the facts came from.
 *
 * Plain text only (no HTML in the data), so a section can never break the page.
 * Server Component.
 */
export function FocusSections({ sections, idPrefix = "focus" }: { sections: FocusSection[]; idPrefix?: string }) {
  return (
    <>
      {sections.map((section) => {
        const headingId = `${idPrefix}-${section.id}-heading`;
        return (
          <section key={section.id} aria-labelledby={headingId} className="mt-8 sm:mt-16">
            <h2 id={headingId} className="text-xl font-extrabold leading-tight text-ink-900 sm:text-3xl">
              {section.heading}
            </h2>

            {section.paragraphs.slice(0, 2).map((text) => (
              <p key={text} className="mt-3 max-w-3xl text-[15px] leading-relaxed text-ink-700 sm:text-base">
                {text}
              </p>
            ))}
            {section.paragraphs.length > 2 && (
              // On phones the rest sits behind "Read more"; on wide screens it is simply shown.
              <ResponsiveDetails
                className="group"
                summaryClassName="mt-3 inline-flex min-h-10 items-center text-sm font-bold text-brand-700 underline underline-offset-4 group-open:hidden sm:hidden"
                summary="Read more"
              >
                {section.paragraphs.slice(2).map((text) => (
                  <p key={text} className="mt-3 max-w-3xl text-[15px] leading-relaxed text-ink-700 sm:text-base">
                    {text}
                  </p>
                ))}
              </ResponsiveDetails>
            )}

            {section.table && (
              <div className="mt-5 max-w-3xl overflow-hidden rounded-2xl border border-ink-900/10 bg-white shadow-sm">
                <table className="w-full text-left text-sm">
                  <caption className="sr-only">{section.table.caption}</caption>
                  <thead className="bg-brand-800 text-sm text-white">
                    <tr>
                      {section.table.head.map((label, i) => (
                        <th
                          key={label}
                          scope="col"
                          className={`px-3 py-2 font-semibold sm:px-4 sm:py-3 ${i > 0 ? "text-right" : ""}`}
                        >
                          {label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ink-900/8">
                    {section.table.rows.map((row, r) => (
                      <tr key={`${r}-${row[0]}`}>
                        {row.map((cell, i) =>
                          i === 0 ? (
                            <th key={`${r}-${i}`} scope="row" className="px-3 py-1.5 font-semibold text-ink-900 sm:px-4 sm:py-3">
                              {cell}
                            </th>
                          ) : (
                            <td key={`${r}-${i}`} className="px-3 py-1.5 text-right tabular-nums text-ink-700 sm:px-4 sm:py-3">
                              {cell}
                            </td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {section.links && section.links.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-2 text-sm">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-block rounded-full border border-ink-900/15 bg-white px-4 py-2 font-semibold text-ink-900 transition-colors hover:border-ink-900 hover:bg-marker-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}

            {section.source && (
              <p className="mt-4 max-w-3xl text-sm text-ink-700">
                Source:{" "}
                <a
                  href={section.source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-brand-700 underline underline-offset-4"
                >
                  {section.source.label}
                </a>
                .
              </p>
            )}
          </section>
        );
      })}
    </>
  );
}
