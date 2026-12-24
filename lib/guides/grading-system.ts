/**
 * Everything the grading system guide says, worked out from the grade tables.
 * No numbers are typed by hand, so the article changes when a table changes.
 */

import { gradeForMarks } from "@/lib/calculators/marks";

export interface MarksRule {
  grade: string;
  gradePoint: number;
  minPercentage: number | null;
  maxPercentage: number | null;
}

export interface MarksTable {
  label: string;
  city: string;
  citySlug: string;
  slug: string;
  scale: number;
  rules: MarksRule[];
}

/** The lowest marks that earn at least this grade point, or null if none do. */
export function marksNeeded(table: MarksTable, gradePoint: number): number | null {
  const marks = table.rules
    .filter((r) => r.minPercentage !== null && r.gradePoint >= gradePoint)
    .map((r) => r.minPercentage as number);
  return marks.length ? Math.min(...marks) : null;
}

/** The lowest marks that earn any grade point at all. */
export function passMark(table: MarksTable): number | null {
  const marks = table.rules.filter((r) => r.minPercentage !== null && r.gradePoint > 0).map((r) => r.minPercentage as number);
  return marks.length ? Math.min(...marks) : null;
}

/** What a university gives for these marks, or null when its table does not say. */
export function resultFor(table: MarksTable, marks: number): { grade: string; gradePoint: number } | null {
  const found = gradeForMarks(marks, table.rules);
  if (found.status !== "ok") return null;
  const rule = table.rules.find((r) => r.grade === found.grade);
  return rule ? { grade: rule.grade, gradePoint: rule.gradePoint } : null;
}

/** "70 marks at 20 universities" style counts, most common first. */
export function tally(values: Array<number | null>): Array<{ value: number; count: number }> {
  const counts = new Map<number, number>();
  for (const value of values) if (value !== null) counts.set(value, (counts.get(value) ?? 0) + 1);
  return [...counts].map(([value, count]) => ({ value, count })).sort((a, b) => b.count - a.count || a.value - b.value);
}

/** Lowest and highest grade points that any of these universities gives for these marks. */
export function spread(tables: MarksTable[], marks: number): { low: number; high: number } | null {
  const points = tables.map((t) => resultFor(t, marks)?.gradePoint).filter((p): p is number => p !== undefined);
  return points.length ? { low: Math.min(...points), high: Math.max(...points) } : null;
}
