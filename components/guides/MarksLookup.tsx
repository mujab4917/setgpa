"use client";

import Link from "next/link";
import { useState } from "react";

import { resultFor, type MarksTable } from "@/lib/guides/grading-system";
import { routes } from "@/lib/routes";

/**
 * Type your marks, see the grade and grade points at every university with a
 * checked table. Runs in the browser; nothing is saved or sent anywhere.
 */
export function MarksLookup({ tables }: { tables: MarksTable[] }) {
  const [text, setText] = useState("75");
  const [search, setSearch] = useState("");

  const marks = text.trim() === "" ? NaN : Number(text);
  const valid = Number.isFinite(marks) && marks >= 0 && marks <= 100;
  const wanted = search.trim().toLowerCase();
  const rows = tables
    .filter((t) => `${t.label} ${t.city}`.toLowerCase().includes(wanted))
    .map((t) => ({ table: t, result: valid ? resultFor(t, marks) : null }))
    .sort((a, b) => (b.result?.gradePoint ?? -1) - (a.result?.gradePoint ?? -1) || a.table.label.localeCompare(b.table.label));

  const field =
    "mt-1 w-full rounded-xl border border-ink-900/15 bg-white px-4 py-2.5 text-base text-ink-900 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/30";

  return (
    <div className="rounded-3xl border border-ink-900/10 bg-white p-4 shadow-elevation-1 sm:p-6">
      <div className="grid gap-3 sm:grid-cols-[9rem_1fr]">
        <label className="text-sm font-semibold text-ink-900">
          Your marks (%)
          <input
            type="number"
            inputMode="decimal"
            min={0}
            max={100}
            value={text}
            onChange={(e) => setText(e.target.value)}
            className={field}
          />
        </label>
        <label className="text-sm font-semibold text-ink-900">
          Find your university or city
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="For example NED or Lahore"
            className={field}
          />
        </label>
      </div>

      <p aria-live="polite" className="mt-3 text-sm text-ink-700">
        {valid ? `${rows.length} of ${tables.length} universities, highest grade points first.` : "Enter marks from 0 to 100."}
      </p>

      <ul className="mt-2 max-h-96 divide-y divide-ink-900/8 overflow-y-auto rounded-2xl border border-ink-900/10">
        {rows.map(({ table, result }) => (
          <li key={`${table.citySlug}/${table.slug}`} className="flex items-center justify-between gap-3 px-4 py-2.5">
            <Link
              href={routes.university(table.citySlug, table.slug)}
              className="min-w-0 text-base font-semibold text-brand-700 underline underline-offset-4"
            >
              {table.label}
            </Link>
            <span className="shrink-0 text-right text-base tabular-nums text-ink-900">
              {result ? (
                <>
                  <strong>{result.grade}</strong> <span className="text-ink-700">{result.gradePoint.toFixed(2)}</span>
                </>
              ) : (
                <span className="text-ink-700">-</span>
              )}
            </span>
          </li>
        ))}
        {rows.length === 0 && <li className="px-4 py-3 text-base text-ink-700">No university matches. Try the city name.</li>}
      </ul>
    </div>
  );
}
