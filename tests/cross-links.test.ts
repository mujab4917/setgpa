import { describe, expect, it } from "vitest";

import { pickCrossLinks } from "@/lib/universities/cross-links";

/** Cities of very different sizes, like the real site: one has 16, several have 1. */
const sizes: Record<string, number> = {
  lahore: 16, karachi: 12, islamabad: 12, rawalpindi: 8, peshawar: 8, faisalabad: 7,
  multan: 8, gujrat: 3, quetta: 5, hyderabad: 5, sialkot: 3, sukkur: 2, swat: 1,
  larkana: 1, muzaffarabad: 1, kampala: 1,
};
const all = Object.entries(sizes).flatMap(([city, n]) =>
  Array.from({ length: n }, (_, i) => ({ id: `${city}-${i}`, citySlug: city, name: `Uni ${String(i).padStart(2, "0")}` })),
);

describe("pickCrossLinks", () => {
  it("returns six different universities, never the same city or the page itself", () => {
    for (const uni of all) {
      const links = pickCrossLinks(all, uni.id, 6);
      expect(links).toHaveLength(6);
      expect(new Set(links.map((l) => l.id)).size).toBe(6);
      expect(links.every((l) => l.citySlug !== uni.citySlug && l.id !== uni.id)).toBe(true);
    }
  });

  it("gives EVERY university inbound links, evenly, even with very uneven city sizes", () => {
    const inbound = new Map<string, number>();
    for (const uni of all) {
      for (const link of pickCrossLinks(all, uni.id, 6)) {
        inbound.set(link.id, (inbound.get(link.id) ?? 0) + 1);
      }
    }
    const counts = all.map((u) => inbound.get(u.id) ?? 0);
    expect(Math.min(...counts)).toBeGreaterThanOrEqual(3); // nobody is left (nearly) unlinked
    expect(Math.max(...counts)).toBeLessThanOrEqual(10);
  });

  it("is stable: the same input gives the same links, whatever order the list arrives in", () => {
    const a = pickCrossLinks(all, "karachi-3", 6).map((l) => l.id);
    const b = pickCrossLinks([...all].reverse(), "karachi-3", 6).map((l) => l.id);
    expect(a).toEqual(b);
  });

  it("copes with tiny lists and unknown ids", () => {
    const small = all.filter((u) => u.citySlug === "lahore" || u.citySlug === "swat");
    expect(pickCrossLinks(small, "swat-0", 6)).toHaveLength(6);
    expect(pickCrossLinks(small, "lahore-0", 6)).toHaveLength(1); // only one university outside Lahore
    expect(pickCrossLinks(all, "nope", 6)).toEqual([]);
  });
});
