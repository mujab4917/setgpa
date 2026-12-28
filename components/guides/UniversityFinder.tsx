"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { routes } from "@/lib/routes";

export interface FinderUniversity {
  citySlug: string;
  cityName: string;
  slug: string;
  name: string;
}

const field = "min-h-12 w-full rounded-xl border border-ink-900/20 bg-white px-3 text-ink-900 disabled:opacity-60";

/** City, then university, then straight to its grade table and calculator. */
export function UniversityFinder({ universities }: { universities: FinderUniversity[] }) {
  const router = useRouter();
  const [city, setCity] = useState("");
  const [slug, setSlug] = useState("");

  const cities = Array.from(new Map(universities.map((u) => [u.citySlug, u.cityName]))).sort((a, b) =>
    a[1].localeCompare(b[1]),
  );
  const inCity = universities.filter((u) => u.citySlug === city);

  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!city) router.push(routes.cities());
    else router.push(slug ? routes.university(city, slug) : routes.city(city));
  }

  return (
    <form onSubmit={onSubmit} className="mt-5 grid gap-3 md:grid-cols-[1fr_1.4fr_auto]">
      <label className="block">
        <span className="sr-only">City</span>
        <select
          value={city}
          onChange={(event) => {
            setCity(event.target.value);
            setSlug("");
          }}
          className={field}
        >
          <option value="">Select your city</option>
          {cities.map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="sr-only">University</span>
        <select value={slug} onChange={(event) => setSlug(event.target.value)} disabled={!city} className={field}>
          <option value="">{city ? "Select your university" : "Select a city first"}</option>
          {inCity.map((u) => (
            <option key={u.slug} value={u.slug}>
              {u.name}
            </option>
          ))}
        </select>
      </label>
      <button type="submit" className="min-h-12 rounded-xl bg-brand-800 px-6 text-sm font-bold text-white transition-colors hover:bg-brand-900">
        View grade table and calculator
      </button>
    </form>
  );
}
