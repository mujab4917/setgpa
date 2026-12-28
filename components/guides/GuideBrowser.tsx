"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";

import { GuideCover } from "@/components/guides/GuideCover";
import type { GuideCategory, GuideSummary } from "@/data/articles/types";
import { formatLongDate } from "@/lib/guides/format-date";
import { routes } from "@/lib/routes";

/**
 * Topic buttons and the guide cards, all one size. Each card is a real link in
 * the server-rendered HTML, so search engines see all guides whatever the filter.
 */

type Filter = "All" | GuideCategory;

const shortLabels: Record<GuideCategory, string> = { Basics: "Basics", Conversion: "Conversions" };

const labels: Record<GuideCategory, string> = {
  Basics: "GPA and CGPA basics",
  Conversion: "Conversions and percentages",
};

const chip = "inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3 text-sm font-bold sm:gap-2 sm:px-4 transition-all duration-150 hover:-translate-y-0.5 motion-reduce:transform-none";
const chipOff = "border-ink-900/15 bg-white text-ink-900 hover:border-brand-700";
/* How a card lifts while the others blur is set by .guide-grid in globals.css. */
const card = "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-ink-900/10 bg-white shadow-elevation-1";
const tag = "inline-block rounded-full bg-marker-200 px-2.5 py-0.5 text-[11px] font-bold text-terracotta-700";
const cardTitle = "mt-2 font-serif text-lg font-semibold leading-snug text-ink-900";

/** Each card starts a moment after the one before it. */
const after = (index: number) => ({ "--d": `${index * 0.05}s` }) as CSSProperties;

export function GuideBrowser({ guides, videoHref }: { guides: GuideSummary[]; videoHref?: string }) {
  const [filter, setFilter] = useState<Filter>("All");
  const categories = Array.from(new Set(guides.map((g) => g.category)));
  const all = filter === "All";
  const shown = all ? guides : guides.filter((g) => g.category === filter);

  return (
    <div>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <h2 id="latest-heading" className="font-serif text-2xl font-semibold text-ink-900">
          {all ? "Latest guides" : labels[filter]}
        </h2>
        <div role="group" aria-label="Filter guides by topic" className="flex flex-wrap gap-2">
          {(["All", ...categories] as Filter[]).map((value) => {
            const active = filter === value;
            const count = value === "All" ? guides.length : guides.filter((g) => g.category === value).length;
            return (
              <button
                key={value}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(value)}
                className={`${chip} ${active ? "border-brand-800 bg-brand-800 text-white" : chipOff}`}
              >
                {/* Shorter words on a phone, so the buttons do not run off the screen. */}
                <span className="sm:hidden">{value === "All" ? "All" : shortLabels[value]}</span>
                <span className="hidden sm:inline">{value === "All" ? "All guides" : labels[value]}</span>
                <span className={`hidden rounded-full px-1.5 text-xs sm:inline ${active ? "bg-white/20 text-white" : "bg-brand-100 text-ink-900"}`}>{count}</span>
              </button>
            );
          })}
          {videoHref && (
            <a href={videoHref} className={`${chip} ${chipOff}`}>
              <span className="sm:hidden">Videos</span>
              <span className="hidden sm:inline">Video guides</span>
            </a>
          )}
        </div>
      </div>

      {/* The key replays the entrance when the topic changes. */}
      <ul key={filter} className="guide-grid mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        {shown.map((guide, i) => (
          <li key={guide.href} className="guide-pop" style={after(i)}>
            <article className={card}>
              <GuideCover cover={guide.cover} className="aspect-[16/9] w-full" />
              <div className="flex flex-1 flex-col items-start p-4">
                <span className={tag}>{labels[guide.category]}</span>
                <h3 className={cardTitle}>
                  <Link href={guide.href} className="after:absolute after:inset-0 group-hover:text-brand-700">
                    {guide.title}
                  </Link>
                </h3>
                <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink-700">{guide.description}</p>
                <p className="mt-auto flex flex-wrap gap-x-3 pt-3 text-[11px] font-semibold text-ink-700">
                  <span>{guide.readingMinutes} min read</span>
                  <span>Updated {formatLongDate(guide.updated)}</span>
                </p>
              </div>
            </article>
          </li>
        ))}


        {/* The tool most readers want next, as one more card of the same size. */}
        {all && (
          <li className="guide-pop" style={after(shown.length)}>
            <article className={card}>
              <div className="flex aspect-[16/9] w-full items-center justify-center overflow-hidden bg-brand-200">
                <svg aria-hidden="true" viewBox="0 0 200 200" className="h-[88%] overflow-visible">
                  <circle cx="100" cy="100" r="82" fill="#ffffff" />
                  <circle cx="100" cy="100" r="58" fill="#c4553a" />
                  <circle cx="100" cy="100" r="34" fill="#ffffff" />
                  <circle cx="100" cy="100" r="13" fill="#c4553a" />
                  <g className="guide-arrow">
                    <path d="M100 100 168 32" stroke="#1f2e29" strokeWidth="7" strokeLinecap="round" />
                    <path d="M168 32 165 12M168 32 188 35M154 46 151 26M154 46 174 49" stroke="#274c3c" strokeWidth="6" strokeLinecap="round" />
                  </g>
                </svg>
              </div>
              <div className="flex flex-1 flex-col items-start p-4">
                <span className={tag}>Calculator</span>
                <h3 className={cardTitle}>
                  <Link href={routes.targetPlanner()} className="after:absolute after:inset-0 group-hover:text-brand-700">
                    Which grades do you need next semester?
                  </Link>
                </h3>
                <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink-700">Set the CGPA you want and see the semester GPA it takes.</p>
                <p className="mt-auto pt-3 text-[11px] font-bold text-brand-700">Open the target GPA calculator</p>
              </div>
            </article>
          </li>
        )}
      </ul>
    </div>
  );
}
