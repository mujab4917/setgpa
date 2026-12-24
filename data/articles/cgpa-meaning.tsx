import { GuideLink, GuideNote, GuideTable } from "@/components/guides/GuideParts";
import { routes } from "@/lib/routes";

import type { Article } from "./types";

/**
 * GUIDE -> /guides/cgpa-meaning
 * Targets "3.67 cgpa meaning", "3.33 cgpa meaning", "3.0 cgpa meaning",
 * "is 3.0 cgpa good". Every threshold below is read from a university's own
 * published regulations (see the source line in the page).
 */

/** The calculator page of each university named in the limits table. */
const pages: Record<string, string> = {
  "FAST-NUCES": routes.university("lahore", "fast-nuces"),
  "UET Lahore": routes.university("lahore", "uet-lahore"),
  UCP: routes.university("lahore", "ucp-lahore"),
  IIUI: routes.university("islamabad", "iiui"),
  "University of Lahore": routes.university("lahore", "university-of-lahore"),
  "University of Gujrat": routes.university("gujrat", "university-of-gujrat"),
};

export const cgpaMeaning: Article = {
  slug: "cgpa-meaning",
  title: "What does a 3.0, 3.33 or 3.67 CGPA mean?",
  metaTitle: "What Does a 3.0, 3.33 or 3.67 CGPA Mean? (Pakistan, 4.0 Scale)",
  metaDescription:
    "A 3.67 CGPA is an A-, 3.33 is a B+ and 3.0 is a B on the common 4.0 table. See what each means, and the CGPA limits for FAST, UET, UCP, IIUI and UOL.",
  category: "Basics",
  readingMinutes: 4,
  published: "2026-12-18",
  updated: "2026-12-24",
  intro:
    "On the common 4.0 table used by most Pakistani universities, a 3.67 CGPA is an A-, 3.33 is a B+ and 3.0 is a B. NUST is different: its B+ is 3.50, so there is no 3.33 or 3.67 there.",
  points: ["3.0, 3.33, 3.67 and 3.5 in letters", "CGPA limits at FAST, UET, UCP, IIUI, UOL", "What to do next to raise it"],
  keyPoints: [
    "On the common 4.0 table: 3.67 = A-, 3.33 = B+, 3.00 = B, 2.67 = B-, 2.33 = C+, 2.00 = C.",
    "A CGPA of 3.0 is above the 2.00 minimum that FAST, UET, UCP, IIUI, UOL and UOG each publish for graduation.",
    "Honours thresholds differ: 3.60 at FAST (Cum laude), 3.70 at UET, 3.80 at IIUI.",
    "A CGPA only means something with its scale. 3.5 out of 4.0 is strong; 3.5 out of 10 is very low.",
  ],
  cover: { art: "semesters", tone: "cream" },
  card: {
    subtitle: "CGPA in letter grades",
    panelTitle: "4.0 scale",
    rows: [
      ["3.67", "A-"],
      ["3.33", "B+"],
      ["3.00", "B"],
      ["2.67", "B-"],
      ["2.00", "C"],
    ],
    chip: "Guide",
  },
  related: [routes.gradingSystem(), routes.howToCalculateGpa(), routes.gpaVsCgpa()],
  sections: [
    {
      id: "letters",
      title: "CGPA values and the letter grade they match",
      body: (
        <>
          <p>
            Most universities in Pakistan, including FAST, UET Lahore, UCP and many others, use grade points in steps of
            about a third. NUST and IIUI use half-point steps instead.
          </p>
          <GuideTable caption="CGPA and letter grade on two common tables" head={["CGPA", "Common table (thirds)", "NUST / IIUI table (halves)"]}>
            {[
              ["4.00", "A", "A"],
              ["3.67", "A-", "between A and B+"],
              ["3.50", "between A- and B+", "B+"],
              ["3.33", "B+", "between B+ and B"],
              ["3.00", "B", "B"],
              ["2.67", "B-", "between B and C+"],
              ["2.50", "between B- and C+", "C+"],
              ["2.33", "C+", "between C+ and C"],
              ["2.00", "C", "C"],
            ].map(([cgpa, a, b]) => (
              <tr key={cgpa}>
                <th scope="row" className="px-4 py-3 font-semibold tabular-nums">
                  {cgpa}
                </th>
                <td className="px-4 py-3">{a}</td>
                <td className="px-4 py-3">{b}</td>
              </tr>
            ))}
          </GuideTable>
          <p>
            A 3.4 or 3.43 CGPA, for example, is between a B+ and an A- on the common table. A CGPA is an average, so it
            can sit between two letters. The table shows which letter it is closest to on
            each scale. See the exact table for{" "}
            <GuideLink href={routes.university("islamabad", "nust")}>NUST</GuideLink> or find yours in the{" "}
            <GuideLink href={routes.universities()}>university list</GuideLink>.
          </p>
        </>
      ),
    },
    {
      id: "thresholds",
      title: "What CGPA each university requires",
      body: (
        <>
          <p>
            These numbers come from each university&rsquo;s own regulations (undergraduate, as read in December 2026).
            Rules change, so check your latest handbook before relying on them.
          </p>
          <GuideTable caption="Published CGPA limits" head={["University", "To graduate", "Honours or medals", "Below this: warning or probation"]}>
            {[
              ["FAST-NUCES", "2.00", "3.60 Cum laude, 3.75 Magna, 3.90 Summa", "Below 2.00 gives a warning"],
              ["UET Lahore", "2.00", "3.70 (honours)", "Below 2.00 is probation"],
              ["UCP", "2.00", "3.50 (medals)", "Below 2.00 gives a warning"],
              ["IIUI", "2.00", "3.80 (medals and honours)", "1.00 to 2.00 is probation"],
              ["University of Lahore", "2.00", "Not found", "Separate probation policy"],
              ["University of Gujrat", "2.00", "Not found", "Semester GPA below 1.50 drops you"],
            ].map(([uni, grad, honours, warn]) => (
              <tr key={uni}>
                <th scope="row" className="px-4 py-3 font-semibold">
                  <GuideLink href={pages[uni]}>{uni}</GuideLink>
                </th>
                <td className="px-4 py-3 tabular-nums">{grad}</td>
                <td className="px-4 py-3">{honours}</td>
                <td className="px-4 py-3">{warn}</td>
              </tr>
            ))}
          </GuideTable>
          <GuideNote title="So is a 3.0 CGPA good?">
            <p>
              A 3.0 clears every graduation minimum above with a full point to spare, and meets the usual 3.0 line for
              many scholarships. It is below the honours level at all of these universities. 3.33 is a solid B+, and
              3.67 is close to the honours range at FAST (3.60).
            </p>
          </GuideNote>
        </>
      ),
    },
    {
      id: "raise",
      title: "How to raise your CGPA",
      body: (
        <>
          <p>
            A new semester moves your CGPA by its credit hours compared with all the credit hours you have already
            completed, so the later you are in your degree, the slower it moves. Enter your current CGPA and credit
            hours into the <GuideLink href={routes.targetPlanner()}>target GPA calculator</GuideLink> to see the GPA you
            need next semester. Some universities also let you repeat a course so the better grade counts; the rule
            differs, so read your own regulations.
          </p>
          <p>
            To check your current number first, use the{" "}
            <GuideLink href={routes.sgpaToCgpa()}>SGPA to CGPA calculator</GuideLink> or read{" "}
            <GuideLink href={routes.gpaVsCgpa()}>GPA vs CGPA</GuideLink>. To see which marks earn each grade point,
            read the <GuideLink href={routes.gradingSystem()}>grading system in Pakistan</GuideLink>.
          </p>
        </>
      ),
    },
  ],
  faq: [
    {
      question: "What is a good CGPA?",
      answer:
        "On a 4.0 scale, 3.0 or more is usually seen as good: it is well above the 2.00 minimum to graduate and meets many scholarship lines. Honours start higher, from 3.50 to 3.80 at the universities listed here.",
    },
    {
      question: "What is a 3.67 CGPA in letter grade?",
      answer:
        "On the common 4.0 table used by many Pakistani universities, 3.67 is an A-. At NUST and IIUI the table has no A-, so 3.67 sits between A (4.00) and B+ (3.50).",
    },
    {
      question: "What is a 3.33 CGPA?",
      answer:
        "A B+ on the common thirds table (A 4.00, A- 3.67, B+ 3.33, B 3.00). At NUST a B+ is 3.50, so 3.33 is between B+ and B.",
    },
    {
      question: "Is a 3.0 CGPA good?",
      answer:
        "It is a B on the common table, above the 2.00 minimum that FAST, UET, UCP, IIUI, UOL and UOG each publish for graduation, and it meets many scholarship minimums. It is below the honours levels, which start at 3.50 to 3.80 depending on the university.",
    },
    {
      question: "What CGPA is required to graduate in Pakistan?",
      answer:
        "Each university sets its own minimum, but the undergraduate regulations of FAST, UET Lahore, UCP, IIUI, UOL and UOG all state 2.00. Check your own handbook for your programme.",
    },
    {
      question: "What CGPA is first class or honours?",
      answer:
        "There is no national rule. FAST gives Cum laude from 3.60, UET Lahore honours from 3.70, and IIUI medals from 3.80 under their regulations. Look up your own university.",
    },
  ],
};
