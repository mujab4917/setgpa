/**
 * University queries. SERVER ONLY.
 *
 * getUniversityBySlug() returns the university together with its grade rules,
 * which is exactly the data the reusable calculators need.
 */

import { prisma } from "@/lib/db";
import type { OverviewUniversity } from "@/lib/cities/grading-overview";
import type {
  UniversityDetail,
  UniversityGradingListItem,
  UniversityListItem,
  UniversitySitemapEntry,
} from "@/types/domain";

/** Active universities of one city, ordered by name. */
export async function getUniversitiesByCitySlug(
  citySlug: string,
): Promise<UniversityListItem[]> {
  const universities = await prisma.university.findMany({
    where: {
      isActive: true,
      city: { slug: citySlug, isActive: true },
    },
    orderBy: { name: "asc" },
    select: {
      id: true,
      name: true,
      shortName: true,
      slug: true,
      shortDescription: true,
      campus: true,
      logoUrl: true,
      isVerified: true,
      city: { select: { name: true, slug: true } },
    },
  });

  return universities.map((university) => ({
    id: university.id,
    name: university.name,
    shortName: university.shortName,
    slug: university.slug,
    shortDescription: university.shortDescription,
    campus: university.campus,
    logoUrl: university.logoUrl,
    isVerified: university.isVerified,
    citySlug: university.city.slug,
    cityName: university.city.name,
  }));
}

/**
 * Every active university of one city with its grade table and profile
 * fields. Feeds the "how grading differs in this city" section of the city
 * page (lib/cities/grading-overview.ts).
 */
export async function getCityGradingOverview(citySlug: string): Promise<OverviewUniversity[]> {
  const universities = await prisma.university.findMany({
    where: { isActive: true, city: { slug: citySlug, isActive: true } },
    orderBy: { name: "asc" },
    select: {
      name: true,
      shortName: true,
      slug: true,
      sector: true,
      universityType: true,
      gradeRules: {
        orderBy: { sortOrder: "asc" },
        select: { grade: true, gradePoint: true },
      },
    },
  });

  return universities;
}

/**
 * Every checked grade table of a Pakistani university that publishes marks
 * ranges. Feeds the grading system guide, so the article always says what the
 * university pages say. Uganda is left out: its marks and scale are different.
 */
export async function getCheckedMarksTables() {
  const universities = await prisma.university.findMany({
    where: {
      isActive: true,
      isVerified: true,
      city: { isActive: true, slug: { not: "kampala" } },
      gradeRules: { some: { minPercentage: { not: null } } },
    },
    orderBy: [{ name: "asc" }],
    select: {
      name: true,
      shortName: true,
      slug: true,
      gpaScale: true,
      city: { select: { slug: true, name: true } },
      gradeRules: {
        orderBy: { sortOrder: "asc" },
        select: { grade: true, gradePoint: true, minPercentage: true, maxPercentage: true },
      },
    },
  });

  return universities;
}

/** One distinct grade-point value for a grade, and the universities that use it. */
export interface GradeSpreadItem {
  gradePoint: number;
  /** How many universities give this grade this value. */
  count: number;
  /** Up to two universities that do, preferred ones first. */
  examples: string[];
}

/**
 * How the SAME letter grade is scored across universities: each distinct
 * grade-point value, how many universities use it, and a couple of names.
 *
 * Drives the home page's "the same grade is not worth the same points"
 * comparison, so it shows the real tables instead of made-up scales and stays
 * right when a table changes.
 *
 * `preferredSlugs` are well-known universities to name first when several share
 * a value. The most widely used values are kept, shown lowest to highest.
 */
export async function getGradeSpread(
  grade: string,
  preferredSlugs: string[] = [],
  maxValues = 4,
): Promise<GradeSpreadItem[]> {
  const rows = await prisma.gradeRule.findMany({
    where: {
      grade,
      university: { isActive: true, city: { isActive: true } },
    },
    select: {
      gradePoint: true,
      university: { select: { slug: true, name: true, shortName: true } },
    },
  });

  const byValue = new Map<number, { slug: string; label: string }[]>();
  for (const row of rows) {
    const list = byValue.get(row.gradePoint) ?? [];
    list.push({ slug: row.university.slug, label: row.university.shortName ?? row.university.name });
    byValue.set(row.gradePoint, list);
  }

  const rank = (slug: string) => {
    const index = preferredSlugs.indexOf(slug);
    return index === -1 ? Number.MAX_SAFE_INTEGER : index;
  };

  return [...byValue.entries()]
    .map(([gradePoint, universities]) => ({
      gradePoint,
      count: universities.length,
      examples: [...universities]
        .sort((a, b) => rank(a.slug) - rank(b.slug) || a.label.localeCompare(b.label))
        .slice(0, 2)
        .map((u) => u.label),
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, maxValues)
    .sort((a, b) => a.gradePoint - b.gradePoint);
}

/**
 * One university page, including its grade table.
 * Returns null when the city or the university does not exist.
 */
export async function getUniversityBySlug(
  citySlug: string,
  universitySlug: string,
): Promise<UniversityDetail | null> {
  const university = await prisma.university.findFirst({
    where: {
      slug: universitySlug,
      isActive: true,
      city: { slug: citySlug, isActive: true },
    },
    select: {
      id: true,
      name: true,
      shortName: true,
      slug: true,
      shortDescription: true,
      description: true,
      campus: true,
      logoUrl: true,
      website: true,
      establishedYear: true,
      sector: true,
      universityType: true,
      notableFor: true,
      gpaScale: true,
      gradingSystemNotes: true,
      gpaExplanation: true,
      cgpaExplanation: true,
      metaTitle: true,
      metaDescription: true,
      ogTitle: true,
      ogDescription: true,
      isVerified: true,
      sourceNote: true,
      city: { select: { id: true, name: true, slug: true } },
      gradeRules: {
        orderBy: { sortOrder: "asc" },
        select: {
          grade: true,
          gradePoint: true,
          minPercentage: true,
          maxPercentage: true,
        },
      },
    },
  });

  if (!university) return null;

  // gradeRules is already the { grade, gradePoint } shape the calculators use.
  return university;
}

/**
 * Every active university across every active city.
 *
 * Used to feed the search box. The list is small (one row per university, a few
 * short fields each) so it is cheap to send to the browser once, which lets the
 * search filter instantly with no network round trip per keystroke.
 */
export async function getAllUniversitiesForSearch(): Promise<UniversityListItem[]> {
  const universities = await prisma.university.findMany({
    where: { isActive: true, city: { isActive: true } },
    orderBy: { name: "asc" },
    select: {
      id: true,
      name: true,
      shortName: true,
      slug: true,
      shortDescription: true,
      campus: true,
      logoUrl: true,
      isVerified: true,
      city: { select: { name: true, slug: true } },
    },
  });

  return universities.map((university) => ({
    id: university.id,
    name: university.name,
    shortName: university.shortName,
    slug: university.slug,
    shortDescription: university.shortDescription,
    campus: university.campus,
    logoUrl: university.logoUrl,
    isVerified: university.isVerified,
    citySlug: university.city.slug,
    cityName: university.city.name,
  }));
}

/** Sector and main field of every active university, for the counts on /universities. */
export async function getUniversityDirectoryFacts() {
  const universities = await prisma.university.findMany({
    where: { isActive: true, city: { isActive: true } },
    orderBy: { name: "asc" },
    select: {
      name: true,
      shortName: true,
      slug: true,
      sector: true,
      universityType: true,
      city: { select: { slug: true } },
    },
  });

  return universities.map(({ city, ...university }) => ({ ...university, citySlug: city.slug }));
}

/**
 * Every active university with its grade table attached, so the standalone
 * target GPA planner can let a student search their own university and get
 * its REAL grades instead of a hand-typed generic scale.
 *
 * A little heavier than getAllUniversitiesForSearch() (each row carries its
 * grade rules), but still small enough to send to the browser once and
 * filter instantly - the same tradeoff that search box already makes.
 */
export async function getAllUniversitiesWithGrading(): Promise<UniversityGradingListItem[]> {
  const universities = await prisma.university.findMany({
    where: { isActive: true, city: { isActive: true } },
    orderBy: { name: "asc" },
    select: {
      id: true,
      name: true,
      shortName: true,
      slug: true,
      shortDescription: true,
      campus: true,
      logoUrl: true,
      isVerified: true,
      gpaScale: true,
      city: { select: { name: true, slug: true } },
      gradeRules: {
        orderBy: { sortOrder: "asc" },
        select: { grade: true, gradePoint: true, minPercentage: true, maxPercentage: true },
      },
    },
  });

  return universities.map((university) => ({
    id: university.id,
    name: university.name,
    shortName: university.shortName,
    slug: university.slug,
    shortDescription: university.shortDescription,
    campus: university.campus,
    logoUrl: university.logoUrl,
    isVerified: university.isVerified,
    citySlug: university.city.slug,
    cityName: university.city.name,
    gpaScale: university.gpaScale,
    gradeRules: university.gradeRules,
  }));
}

/**
 * Other universities in the same city, for the "related" section at the bottom
 * of a university page. Internal links like these help students compare
 * campuses and help search engines discover every page.
 */
export async function getRelatedUniversities(
  citySlug: string,
  excludeSlug: string,
  limit = 4,
): Promise<UniversityListItem[]> {
  const universities = await prisma.university.findMany({
    where: {
      isActive: true,
      slug: { not: excludeSlug },
      city: { slug: citySlug, isActive: true },
    },
    orderBy: { name: "asc" },
    take: limit,
    select: {
      id: true,
      name: true,
      shortName: true,
      slug: true,
      shortDescription: true,
      campus: true,
      logoUrl: true,
      isVerified: true,
      city: { select: { name: true, slug: true } },
    },
  });

  return universities.map((university) => ({
    id: university.id,
    name: university.name,
    shortName: university.shortName,
    slug: university.slug,
    shortDescription: university.shortDescription,
    campus: university.campus,
    logoUrl: university.logoUrl,
    isVerified: university.isVerified,
    citySlug: university.city.slug,
    cityName: university.city.name,
  }));
}

/** Every active university - used by generateStaticParams and sitemap.ts. */
export async function getAllUniversityPaths(): Promise<UniversitySitemapEntry[]> {
  const universities = await prisma.university.findMany({
    where: { isActive: true, city: { isActive: true } },
    select: {
      slug: true,
      updatedAt: true,
      city: { select: { slug: true } },
    },
  });

  return universities.map((university) => ({
    slug: university.slug,
    citySlug: university.city.slug,
    updatedAt: university.updatedAt,
  }));
}
