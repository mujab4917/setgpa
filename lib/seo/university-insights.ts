/**
 * Written content worked out from the grade tables themselves.
 *
 * Every university page gets a short section that says what is distinctive about
 * ITS table (does an A reach 4.00? are there minus grades? what is a B+ worth
 * here compared with the other universities on the site?). The sentences are
 * built from the database rows, so each page's text differs because its data
 * does, and a number in the text can never disagree with the table on the page.
 *
 * Nothing here states a fact about a university's rules beyond what is in its
 * table, and a table that has not been checked against a handbook says so.
 */

import type { FocusSection } from "@/data/focus-pages";
import { formatGpa } from "@/lib/calculators/validation";

export interface InsightPeer {
  id: string;
  name: string;
  shortName: string | null;
  gpaScale: number;
  isVerified: boolean;
  gradeRules: ReadonlyArray<{
    grade: string;
    gradePoint: number;
    minPercentage?: number | null;
    maxPercentage?: number | null;
  }>;
}

const labelOf = (u: Pick<InsightPeer, "name" | "shortName">) => u.shortName ?? u.name;

function joinList(items: string[]): string {
  if (items.length <= 1) return items.join("");
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

/** "an F", "an A", but "a B": it depends on how the letter is said. */
const article = (grade: string) => ("AEFHILMNORSX".includes(grade.trim().charAt(0).toUpperCase()) ? "an" : "a");

const hasMinus = (u: InsightPeer) => u.gradeRules.some((g) => g.grade.endsWith("-"));
const hasBands = (u: InsightPeer) => u.gradeRules.some((g) => typeof g.minPercentage === "number");
const pointsOf = (u: InsightPeer, grade: string) => u.gradeRules.find((g) => g.grade === grade)?.gradePoint;

/** How many universities give each point value to one grade, most common first. */
export function gradeValueSpread(
  peers: readonly InsightPeer[],
  grade: string,
): Array<{ points: number; count: number; examples: string[] }> {
  const byPoints = new Map<number, string[]>();
  for (const peer of peers) {
    const points = pointsOf(peer, grade);
    if (points === undefined) continue;
    byPoints.set(points, [...(byPoints.get(points) ?? []), labelOf(peer)]);
  }
  return [...byPoints.entries()]
    .map(([points, names]) => ({ points, count: names.length, examples: names }))
    .sort((a, b) => b.count - a.count || b.points - a.points);
}

/** Site-wide numbers used on the All universities page. */
export function directoryStats(peers: readonly InsightPeer[]) {
  const scale4 = peers.filter((p) => p.gpaScale === 4);
  const topIsA = scale4.map((p) => pointsOf(p, "A")).filter((v): v is number => v !== undefined);
  return {
    total: peers.length,
    scales: [...new Set(peers.map((p) => p.gpaScale))].sort((a, b) => a - b),
    scale4Count: scale4.length,
    verified: peers.filter((p) => p.isVerified).length,
    withBands: peers.filter(hasBands).length,
    withoutMinus: peers.filter((p) => !hasMinus(p)).length,
    aFull: topIsA.filter((v) => v >= 4).length,
    aLower: topIsA.filter((v) => v < 4).length,
    bPlus: gradeValueSpread(scale4, "B+"),
  };
}

/**
 * The "how this table compares" section for one university, or null when the
 * university has no grades. `peers` should be every active university.
 */
export function buildGradeInsights(self: InsightPeer, peers: readonly InsightPeer[]): FocusSection | null {
  const rules = self.gradeRules;
  if (rules.length === 0) return null;

  const label = labelOf(self);
  const scale = self.gpaScale;
  const max = Math.max(...rules.map((g) => g.gradePoint));
  const topGrades = rules.filter((g) => g.gradePoint === max).map((g) => g.grade);
  const next = rules.find((g) => g.gradePoint < max && g.gradePoint > 0);
  const paragraphs: string[] = [];

  // 1. The top of the table.
  const topSentence =
    topGrades.length > 1
      ? `${joinList(topGrades)} are all worth the full ${formatGpa(max)}, so a student can reach the top of the scale with any of them.`
      : `Only ${topGrades[0]} earns the full ${formatGpa(max)}${
          next ? `; the next grade, ${next.grade}, is worth ${formatGpa(next.gradePoint)}` : ""
        }.`;
  paragraphs.push(
    `${label} grades on a ${formatGpa(scale)}-point scale with ${rules.length} grades, from ${rules[0].grade} down to ${rules[rules.length - 1].grade}. ${topSentence}`,
  );

  // 2. Minus grades and the lowest pass.
  const minus = rules.filter((g) => g.grade.endsWith("-"));
  const passing = rules.filter((g) => g.gradePoint > 0);
  const lowestPass = passing[passing.length - 1];
  const fail = rules.find((g) => g.gradePoint === 0);
  paragraphs.push(
    `${
      minus.length === 0
        ? "The table has no minus grades, so each letter is a bigger step than at universities that use A- and B-."
        : `The table includes ${joinList(minus.map((g) => `${g.grade} (${formatGpa(g.gradePoint)})`))}.`
    } The lowest grade that still earns points is ${lowestPass.grade} (${formatGpa(lowestPass.gradePoint)})${
      fail ? `; ${article(fail.grade)} ${fail.grade} is worth 0.00 but its credit hours still count in the total` : ""
    }.`,
  );

  // 3. Comparison with universities on the same scale, using one common grade.
  const sameScale = peers.filter((p) => p.gpaScale === scale);
  const reference = ["B+", "A-"].find((g) => pointsOf(self, g) !== undefined);
  let table: FocusSection["table"];
  if (reference && sameScale.length >= 5) {
    const spread = gradeValueSpread(sameScale, reference);
    const own = pointsOf(self, reference) as number;
    const ownCount = spread.find((s) => s.points === own)?.count ?? 1;
    const total = spread.reduce((sum, s) => sum + s.count, 0);
    const top = spread.slice(0, 3);
    paragraphs.push(
      `Universities do not agree on what the same letter is worth. Of the ${total} universities on this site that give ${article(reference)} ${reference}, ${joinList(
        top.map((s) => `${s.count} use ${formatGpa(s.points)}`),
      )}${spread.length > top.length ? ", with the rest using other values" : ""}. ${label} gives ${formatGpa(own)}, the same as ${
        ownCount - 1
      } other ${ownCount - 1 === 1 ? "university" : "universities"}, so ${article(reference)} ${reference} here is not automatically worth the same as ${article(reference)} ${reference} at another university.`,
    );
    table = {
      caption: `What a ${reference} is worth at ${total} universities`,
      head: [`${reference} is worth`, "Universities", "Examples"],
      rows: spread.slice(0, 6).map((s) => [
        formatGpa(s.points),
        String(s.count),
        s.examples.includes(label)
          ? `${label}${s.examples.length > 1 ? ` and ${s.examples.length - 1} more` : ""}`
          : joinList(s.examples.slice(0, 2)) + (s.examples.length > 2 ? `, +${s.examples.length - 2}` : ""),
      ]),
    };
  } else if (sameScale.length < 5) {
    paragraphs.push(
      `${label} is one of only ${sameScale.length} ${sameScale.length === 1 ? "university" : "universities"} on this site that grade out of ${formatGpa(scale)}, so a calculator built for the ${formatGpa(4)} scale would give the wrong result here.`,
    );
  }

  // 4. Marks bands.
  const withBands = peers.filter(hasBands).length;
  paragraphs.push(
    hasBands(self)
      ? `This table has marks ranges for its grades, so you can type your marks into the calculator and the grade fills in. Only ${withBands} of the ${peers.length} universities on this site have marks ranges recorded.`
      : `This table has no marks ranges recorded, so pick each course's grade directly in the calculator.`,
  );

  // 5. How far to trust the table.
  paragraphs.push(
    self.isVerified
      ? `This table was checked against a source the university publishes; the source is named at the bottom of the page.`
      : `This table follows the pattern published for ${label} where one was found, or the closest documented pattern, and has not been checked against a handbook yet. If yours differs, message us on WhatsApp and we will correct it.`,
  );

  return {
    id: "grade-table-compared",
    heading: `${label} grading system compared with other universities`,
    paragraphs,
    table,
  };
}
