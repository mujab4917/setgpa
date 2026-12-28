"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import { trackEvent } from "@/lib/analytics";

export interface SearchEntry {
  href: string;
  title: string;
  /** Shown under the title: the topic of a guide or the city of a university. */
  detail: string;
  /** Extra words that should find it, such as a short name. */
  words?: string;
  kind: "guide" | "university";
}

function find(entries: SearchEntry[], words: string[], max: number): SearchEntry[] {
  return entries
    .filter((entry) => {
      const text = `${entry.title} ${entry.detail} ${entry.words ?? ""}`.toLowerCase();
      return words.every((word) => text.includes(word));
    })
    .slice(0, max);
}

/** One box that finds both guides and university calculators. */
export function GuideSearch({ entries }: { entries: SearchEntry[] }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const trimmed = query.toLowerCase().replace(/\s+/g, " ").trim();

  const results = useMemo(() => {
    if (!trimmed) return [];
    const words = trimmed.split(" ");
    return [
      ...find(entries.filter((e) => e.kind === "guide"), words, 4),
      ...find(entries.filter((e) => e.kind === "university"), words, 5),
    ];
  }, [entries, trimmed]);

  useEffect(() => setActive(0), [trimmed]);

  // Same events as the university search box, sent once the typing pauses.
  useEffect(() => {
    if (trimmed.length < 2) return;
    const timer = window.setTimeout(() => {
      trackEvent("search", { search_term: trimmed, search_context: "guides", results_count: results.length });
      if (results.length === 0) trackEvent("search_no_results", { search_term: trimmed, search_context: "guides" });
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [trimmed, results.length]);

  function trackChoice(entry: SearchEntry, position: number) {
    if (entry.kind !== "university") return;
    trackEvent("search_result_click", {
      search_term: trimmed,
      search_context: "guides",
      university: entry.title,
      city: entry.detail,
      position: position + 1,
    });
  }

  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const chosen = results[active];
    if (!chosen) return;
    trackChoice(chosen, active);
    router.push(chosen.href);
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") setQuery("");
    if (results.length === 0) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((i) => (i + 1) % results.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((i) => (i - 1 + results.length) % results.length);
    }
  }

  const showList = open && trimmed !== "";

  return (
    <form
      role="search"
      onSubmit={onSubmit}
      onFocus={() => setOpen(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      className="relative w-full"
    >
      <label htmlFor="guide-search" className="sr-only">
        Search guides and universities
      </label>
      <div className="flex items-center gap-2 rounded-full border border-ink-900/15 bg-white p-1.5 pl-5 shadow-elevation-2 focus-within:border-brand-600 focus-within:ring-4 focus-within:ring-brand-200">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-5 w-5 shrink-0 text-ink-700">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          id="guide-search"
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          onKeyDown={onKeyDown}
          placeholder="Guide or university name"
          autoComplete="off"
          role="combobox"
          aria-expanded={showList}
          aria-controls="guide-search-results"
          aria-activedescendant={showList && results.length > 0 ? `guide-option-${active}` : undefined}
          className="min-w-0 flex-1 bg-transparent py-2.5 text-ink-900 outline-none placeholder:text-ink-700/70"
        />
        <button type="submit" className="shrink-0 rounded-full bg-brand-800 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-900 sm:px-8">
          Search
        </button>
      </div>

      <div id="guide-search-results" aria-live="polite">
        {showList && (
          <div className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-ink-900/10 bg-white shadow-elevation-3">
            {results.length === 0 ? (
              <p className="p-4 text-sm text-ink-700">Nothing matched. Try a university name or a topic such as percentage.</p>
            ) : (
              <ul role="listbox" className="max-h-80 divide-y divide-ink-900/8 overflow-y-auto">
                {results.map((entry, index) => (
                  <li key={entry.href} id={`guide-option-${index}`} role="option" aria-selected={index === active}>
                    <Link
                      href={entry.href}
                      onMouseEnter={() => setActive(index)}
                      onClick={() => trackChoice(entry, index)}
                      className={`block px-4 py-2.5 ${index === active ? "bg-brand-50" : ""}`}
                    >
                      <span className="block font-semibold leading-snug text-ink-900">{entry.title}</span>
                      <span className="block text-xs text-ink-700">{entry.detail}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </form>
  );
}
