import { describe, expect, it } from "vitest";

import { buildGradeInsights, directoryStats, gradeValueSpread, type InsightPeer } from "@/lib/seo/university-insights";

function uni(id: string, shortName: string, grades: Array<[string, number]>, opts: Partial<InsightPeer> = {}): InsightPeer {
  return {
    id,
    name: `${shortName} University`,
    shortName,
    gpaScale: Math.max(...grades.map(([, p]) => p)) > 4 ? 5 : 4,
    isVerified: false,
    gradeRules: grades.map(([grade, gradePoint]) => ({ grade, gradePoint })),
    ...opts,
  };
}

const THIRDS: Array<[string, number]> = [["A", 4], ["A-", 3.67], ["B+", 3.33], ["B", 3], ["B-", 2.67], ["C", 2], ["D", 1], ["F", 0]];
const HALVES: Array<[string, number]> = [["A", 4], ["B+", 3.5], ["B", 3], ["C+", 2.5], ["C", 2], ["D", 1], ["F", 0]];
const GCU: Array<[string, number]> = [["A+", 4], ["A", 3.7], ["B+", 3.3], ["B", 3], ["C", 2], ["D", 1], ["F", 0]];

const peers = [
  uni("1", "AAA", THIRDS), uni("2", "BBB", THIRDS), uni("3", "CCC", THIRDS),
  uni("4", "DDD", HALVES), uni("5", "EEE", HALVES), uni("6", "GCU", GCU),
  uni("7", "MAK", [["A+", 5], ["A", 5], ["B+", 4.5], ["B", 4], ["D", 2], ["F", 0]]),
];

describe("buildGradeInsights", () => {
  it("says when only the top grade reaches the full scale, and what the next grade is worth", () => {
    const text = buildGradeInsights(peers[5], peers)!.paragraphs.join(" ");
    expect(text).toContain("Only A+ earns the full 4.00; the next grade, A, is worth 3.70.");
  });

  it("says when several grades reach the full scale", () => {
    const text = buildGradeInsights(peers[6], peers)!.paragraphs.join(" ");
    expect(text).toContain("A+ and A are all worth the full 5.00");
  });

  it("describes a table without minus grades differently from one with them", () => {
    expect(buildGradeInsights(peers[3], peers)!.paragraphs[1]).toContain("no minus grades");
    expect(buildGradeInsights(peers[0], peers)!.paragraphs[1]).toContain("A- (3.67)");
  });

  it("builds a comparison table whose counts add up to the universities on the same scale that give the grade", () => {
    const section = buildGradeInsights(peers[0], peers)!;
    const sameScaleWithBPlus = peers.filter((p) => p.gpaScale === 4 && p.gradeRules.some((g) => g.grade === "B+")).length;
    const counted = section.table!.rows.reduce((sum, row) => sum + Number(row[1]), 0);
    expect(counted).toBe(sameScaleWithBPlus);
    expect(section.table!.rows.some((row) => row[2].startsWith("AAA"))).toBe(true);
  });

  it("does not compare against a 4.0 table when too few universities share the scale", () => {
    const section = buildGradeInsights(peers[6], peers)!;
    expect(section.table).toBeUndefined();
    expect(section.paragraphs.join(" ")).toContain("one of only 1 university");
  });

  it("is honest about a table that has not been checked, and says so for one that has", () => {
    expect(buildGradeInsights(peers[0], peers)!.paragraphs.at(-1)).toContain("has not been checked against a handbook");
    const verified = { ...peers[0], isVerified: true };
    expect(buildGradeInsights(verified, peers)!.paragraphs.at(-1)).toContain("checked against a source");
  });

  it("gives different universities different text", () => {
    const a = buildGradeInsights(peers[0], peers)!.paragraphs.join(" ");
    const b = buildGradeInsights(peers[3], peers)!.paragraphs.join(" ");
    expect(a).not.toBe(b);
  });

  it("returns null for a university with no grades", () => {
    expect(buildGradeInsights({ ...peers[0], gradeRules: [] }, peers)).toBeNull();
  });
});

describe("directoryStats and gradeValueSpread", () => {
  it("counts scales, minus grades and the value of a B+", () => {
    const stats = directoryStats(peers);
    expect(stats.total).toBe(7);
    expect(stats.scales).toEqual([4, 5]);
    expect(stats.withoutMinus).toBe(4); // HALVES x2, GCU, MAK
    expect(stats.bPlus[0].points).toBe(3.33);
    expect(gradeValueSpread(peers, "B+").reduce((s, v) => s + v.count, 0)).toBe(7);
  });
});
