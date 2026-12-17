/**
 * PRIORITY PAGES
 *
 * Pages we want to rank first get hand-tuned wording here: the exact phrases
 * students type, a worked example, extra written sections and extra questions.
 * Everything numeric in the generated parts of these pages is still computed
 * from the database grade table, so that text can never disagree with the
 * table above it. Facts written by hand in this file (such as a university's
 * degree classes) must come from the university's own published rules; each
 * such section carries a `source` link and the date it was checked.
 *
 * Why University of Gujrat first (Semrush, Pakistan, English):
 *   "uog" 33,100 and "university of gujrat" 18,100 are people looking for the
 *   university's own site and portals - we cannot and should not chase those.
 *   The calculator searches are small ("uog gpa" ~30/month, "uog cgpa
 *   calculator" and "uog gpa calculator" too low to be listed) but weakly
 *   served: the results are a Play Store app, a blog post and two generic
 *   calculator sites. One precise, useful page can realistically win them.
 *
 * Why Makerere (Uganda): a student asked for it directly, it uses a 5.0 scale
 * that a generic 4.0 calculator gets wrong, and Makerere publishes its grading
 * rules in its Academic Policies Manual (Revised Version 2025) and on mak.ac.ug/students/grading, which every number below is taken from.
 *
 * Keys: universities use "<citySlug>/<universitySlug>", cities use the slug.
 */

import { routes } from "@/lib/routes";
import type { FaqItem } from "@/lib/seo/faq";

export interface ExampleCourse {
  creditHours: number;
  grade: string;
}

/** A block of written content: a heading, short paragraphs, and optional extras. */
export interface FocusSection {
  /** Used for the heading's anchor id. */
  id: string;
  heading: string;
  paragraphs: string[];
  table?: { caption: string; head: string[]; rows: string[][] };
  /** Links to related pages, shown as small buttons under the text. */
  links?: Array<{ label: string; href: string }>;
  /** Where the facts in this section came from. */
  source?: { label: string; href: string };
}

/** Questions that the generated FAQ in lib/seo/focus-faq.ts can leave out. */
export type FocusFaqKey = "lowestPass" | "minus" | "percentage";

export interface UniversityFocus {
  /** The <h1>: includes both "University of Gujrat" and "UOG". */
  h1: string;
  heroDescription: string;
  /** Keyword-first title WITHOUT the brand (the brand is added when it fits). */
  metaTitle: string;
  /** Wordings from longest to shortest; the first that fits is used. */
  metaDescriptions: string[];
  /** A realistic semester for the worked example (grades must exist in the table). */
  exampleCourses: ExampleCourse[];
  /** A second semester for the CGPA example: its GPA and credit hours. */
  secondSemester: { gpa: number; creditHours: number };
  /** Extra written sections, shown after the worked example. */
  sections?: FocusSection[];
  /** Questions written for this university, added after the generated ones. */
  extraFaq?: FaqItem[];
  /** Generated questions that do not fit this university's rules. */
  skipFaq?: FocusFaqKey[];
}

/** Makerere's policy document: the grading table, degree classes, retakes and probation. */
const MAKERERE_POLICY_MANUAL = {
  label: "Makerere University Academic Policies Manual, Revised Version 2025 (policies.mak.ac.ug), checked 22 November 2026",
  href: "https://policies.mak.ac.ug/sites/default/files/policies/Makerere-Academic-Policies-Manual-Revised-Version-2025.pdf",
};

/** The "Grading" page on the university website: same table for A+ to D. */
const MAKERERE_GRADING_PAGE = {
  label: "Makerere University, Grading page (mak.ac.ug), checked 22 November 2026",
  href: "https://mak.ac.ug/students/grading",
};

export const universityFocus: Record<string, UniversityFocus> = {
  "gujrat/university-of-gujrat": {
    h1: "University of Gujrat (UOG) GPA & CGPA Calculator",
    heroDescription:
      "Free UOG GPA calculator and CGPA calculator for University of Gujrat students. Type your marks and the grade fills in.",
    metaTitle: "UOG GPA & CGPA Calculator (University of Gujrat)",
    metaDescriptions: [
      "Free UOG GPA and CGPA calculator for University of Gujrat students. Enter your marks and the grade fills in from the UOG table.",
      "Free UOG GPA and CGPA calculator for University of Gujrat students. Enter marks to get your UOG grade.",
      "Free UOG GPA and CGPA calculator for University of Gujrat students.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 3, grade: "B" },
      { creditHours: 2, grade: "B-" },
      { creditHours: 1, grade: "A+" },
    ],
    secondSemester: { gpa: 3.5, creditHours: 15 },
    extraFaq: [
      {
        question: `Is "UOG" the University of Gujrat?`,
        answer: `Yes. UOG is the usual short name for the University of Gujrat, which students also search for as Gujrat University. This page uses the grade table for the Hafiz Hayat Campus. Other Gujrat institutions, such as UOL Gujrat Campus, have their own pages because their grade points differ.`,
      },
      {
        question: `Has UOG changed its grading rules?`,
        answer: `UOG publishes its semester rules on uog.edu.pk, and revised semester-system rules from 2025 are listed there. The table on this page is the one students report on their result cards. If you were admitted recently, compare it with your department's notification before relying on a result.`,
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // Universities people actually search for (Search Console, 3 months to
  // 28 Nov 2026). Every statement about a grade is taken from the grade table
  // on the page; nothing here claims a rule that the table does not show.
  // ---------------------------------------------------------------------------

  // "nust gpa calculator" 310 impressions, position 5.4; "nust cgpa calculator" 53; "gpa calculator nust" 74.
  "islamabad/nust": {
    h1: "NUST GPA Calculator & CGPA Calculator",
    heroDescription:
      "Free NUST GPA calculator and CGPA calculator on NUST's 0.50-step grade table: A is 4.00, B+ is 3.50, and there are no minus grades.",
    metaTitle: "NUST GPA Calculator & CGPA Calculator",
    metaDescriptions: [
      "Free NUST GPA & CGPA calculator on the NUST table: B+ is 3.50, not 3.33, and there are no minus grades. Add grades and credit hours for your result.",
      "Free NUST GPA & CGPA calculator: B+ is 3.50, not 3.33, and there are no minus grades.",
      "Free NUST GPA and CGPA calculator using the NUST grade table: A = 4.00, B+ = 3.50, no minus grades.",
      "Free NUST GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 4, grade: "B" },
      { creditHours: 3, grade: "C+" },
      { creditHours: 1, grade: "A" },
    ],
    secondSemester: { gpa: 3.2, creditHours: 16 },

    sections: [
      {
        id: "worth-per-course",
        heading: "What each grade is worth in a NUST course",
        paragraphs: [
          "A course's quality points are its grade points multiplied by its credit hours. Your GPA is the total quality points divided by the total credit hours, so a 4-credit course moves your GPA more than a 1-credit lab does.",
          "Here is the NUST table worked out for the usual course sizes. Read across to see what one course adds to your total.",
        ],
        table: {
          caption: "Quality points for one NUST course",
          head: ["Grade", "Grade points", "1 credit hour", "3 credit hours", "4 credit hours"],
          rows: [
            ["A", "4.00", "4.00", "12.00", "16.00"],
            ["B+", "3.50", "3.50", "10.50", "14.00"],
            ["B", "3.00", "3.00", "9.00", "12.00"],
            ["C+", "2.50", "2.50", "7.50", "10.00"],
            ["C", "2.00", "2.00", "6.00", "8.00"],
            ["D+", "1.50", "1.50", "4.50", "6.00"],
            ["D", "1.00", "1.00", "3.00", "4.00"],
            ["F", "0.00", "0.00", "0.00", "0.00"],
          ],
        },
        links: [
          { label: "How to calculate GPA and CGPA", href: routes.howToCalculateGpa() },
          { label: "SGPA to CGPA calculator", href: routes.sgpaToCgpa() },
        ],
      },
      {
        id: "nust-vs-other-tables",
        heading: "Why a NUST result differs from a 3.33 calculator",
        paragraphs: [
          "Many universities give a B+ 3.33, a C+ 2.33 and a D+ 1.33, and also have A- and B- grades. NUST's table moves in half-point steps with no minus grades, so the same letters are worth more at NUST. That is why a calculator built for another university can show a different GPA for the same transcript.",
        ],
        table: {
          caption: "The same semester on the NUST table and on a 3.33 table",
          head: ["Grades in every course", "NUST table", "3.33 table"],
          rows: [
            ["All A", "4.00", "4.00"],
            ["All B+", "3.50", "3.33"],
            ["All C+", "2.50", "2.33"],
            ["All D+", "1.50", "1.33"],
          ],
        },
        links: [
          { label: "GPA vs CGPA: what is the difference?", href: routes.gpaVsCgpa() },
          { label: "All Islamabad universities", href: routes.city("islamabad") },
        ],
      },
      {
        id: "move-your-cgpa",
        heading: "How much can one semester move your NUST CGPA?",
        paragraphs: [
          "Suppose you have 30 credit hours behind you with a CGPA of 3.00, and you take 15 more credit hours next semester. Your new CGPA is the average of both periods, weighted by credit hours.",
        ],
        table: {
          caption: "CGPA of 3.00 after 30 credit hours, then a 15-credit semester",
          head: ["Next semester GPA", "New CGPA"],
          rows: [
            ["4.00", "3.33"],
            ["3.60", "3.20"],
            ["3.50", "3.17"],
            ["3.00", "3.00"],
            ["2.50", "2.83"],
          ],
        },
        links: [
          { label: "Target GPA calculator for NUST", href: routes.targetPlannerFor({ citySlug: "islamabad", universitySlug: "nust" }) },
          { label: "CGPA full form and meaning", href: routes.cgpaFullForm() },
        ],
      },
      {
        id: "retake-arithmetic",
        heading: "Retaking a course: how the numbers change",
        paragraphs: [
          "How a retake counts depends on the rule your department applies, so check it before you plan around the result. The arithmetic for the two common cases is below, so you can see how much is at stake.",
          "Take a 3-credit course where you got a D (1.00), with 30 credit hours and 84 quality points so far (CGPA 2.80), and you retake it for a B (3.00). If the new grade replaces the old one, you remove 3 quality points and add 9, giving 90 over 30 credit hours: a CGPA of 3.00. If both attempts count, you have 93 quality points over 33 credit hours: a CGPA of 2.82.",
          "To see the replacement case in the calculator, enter the course once with its new grade.",
        ],
      },
    ],

    extraFaq: [
      {
        question: "How do I calculate my NUST CGPA from my semester GPAs?",
        answer:
          "Multiply each semester's GPA by its credit hours, add those results, and divide by the total credit hours. For example, a 3.20 GPA over 16 credit hours and a 3.60 GPA over 15 credit hours give (51.2 + 54.0) divided by 31, which is 3.39. Averaging 3.20 and 3.60 directly would give 3.40, so the weighting matters. The CGPA tab does this for you.",
      },
      {
        question: "Why is my NUST GPA different on another calculator?",
        answer:
          "The other calculator is probably using a different grade table. At NUST a B+ is worth 3.50, but many universities use 3.33 and also have minus grades. This page uses the NUST table shown above, so use it, not a generic 4.0 calculator.",
      },
      {
        question: "Is NUST GPA out of 4.00?",
        answer:
          "In the table used here, yes: the highest grade, A, is worth 4.00, so a GPA or CGPA cannot go above 4.00.",
      },
      {
        question: "Is SGPA the same as GPA at NUST?",
        answer:
          "SGPA is simply the semester GPA, one term only. The GPA tab on this page gives it, and the CGPA tab combines your semesters into the cumulative figure. See the guide on GPA vs CGPA for the difference.",
      },
      {
        question: "How does a retaken course change my NUST CGPA?",
        answer:
          "It depends on the rule your department applies: if the new grade replaces the old one, only the new grade counts; if both attempts count, both are averaged in. Enter the course once with its new grade to see the replacement case, and confirm the rule with your department before relying on the result.",
      },
      {
        question: "Is there a NUST GPA calculator and CGPA calculator?",
        answer:
          "Yes. This page is a free NUST GPA calculator and NUST CGPA calculator. Pick the grade for each course and enter its credit hours to get your semester GPA, then use the CGPA tab to combine your semesters. It uses the NUST grade table shown on this page.",
      },
      {
        question: "Does NUST have minus grades like A- or B-?",
        answer:
          "Not in the NUST table used here. The grades are A, B+, B, C+, C, D+, D and F, in steps of 0.50 grade points, so a B+ is worth 3.50 and a B is worth 3.00.",
      },
      {
        question: "Can I use another university's GPA calculator for NUST?",
        answer:
          "It can give the wrong answer, because universities do not agree on what a letter is worth. A B+ is 3.50 in the NUST table but 3.33 at some other universities. Use the calculator built on your own university's table.",
      },
    ],
  },

  // "uet gpa calculator" 113 / "gpa calculator uet" 67 (position 5.7) / "cgpa calculator uet" 22 (position 62).
  "lahore/uet-lahore": {
    h1: "UET Lahore GPA Calculator & CGPA Calculator",
    heroDescription:
      "Free UET Lahore GPA calculator and UET CGPA calculator. Pick your grades and credit hours; A+ and A are both 4.00 and A- is 3.70 in this table.",
    metaTitle: "UET Lahore GPA Calculator & CGPA Calculator",
    metaDescriptions: [
      "Free UET Lahore GPA calculator and UET CGPA calculator. Uses the UET grade table (A+ and A = 4.00, A- = 3.70), with the formulas explained.",
      "Free UET Lahore GPA and CGPA calculator using the UET grade table: A+ and A = 4.00, A- = 3.70.",
      "Free UET Lahore GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "A-" },
      { creditHours: 4, grade: "B+" },
      { creditHours: 3, grade: "B" },
      { creditHours: 1, grade: "A+" },
    ],
    secondSemester: { gpa: 3.4, creditHours: 17 },
    extraFaq: [
      {
        question: "Is this the UET GPA calculator for Lahore?",
        answer:
          "Yes. This is the GPA calculator and CGPA calculator for the University of Engineering and Technology Lahore (UET Lahore). Other UET campuses have their own pages where they are listed, because grade tables can differ between campuses.",
      },
      {
        question: "How do I calculate my UET CGPA?",
        answer:
          "Work out the GPA of each semester, multiply it by that semester's credit hours, add the results, and divide by the total credit hours. The CGPA tab on this page does it for you: enter each semester's GPA and credit hours.",
      },
      {
        question: "What is an A worth at UET Lahore?",
        answer:
          "In the UET Lahore table used here, A+ and A are both worth 4.00, A- is 3.70 and B+ is 3.30. Check your department's notification if you were admitted under different rules.",
      },
    ],
  },

  // "gcu gpa calculator" 21 impressions, position 3.7 (6 clicks); "gpa calculator gcu" 10.
  "lahore/gcu-lahore": {
    h1: "GCU Lahore GPA Calculator & CGPA Calculator",
    heroDescription:
      "Free GCU Lahore GPA calculator and CGPA calculator. In this table only an A+ is worth 4.00; an A is 3.70, so a generic calculator can overstate your GPA.",
    metaTitle: "GCU Lahore GPA Calculator & CGPA Calculator",
    metaDescriptions: [
      "Free GCU Lahore GPA calculator and CGPA calculator. In the GCU table only A+ is 4.00 and A is 3.70, with the formulas explained.",
      "Free GCU Lahore GPA and CGPA calculator using the GCU table: A+ = 4.00, A = 3.70.",
      "Free GCU Lahore GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A+" },
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 4, grade: "B" },
      { creditHours: 2, grade: "B-" },
    ],
    secondSemester: { gpa: 3.3, creditHours: 15 },
    extraFaq: [
      {
        question: "Is an A worth 4.00 at GCU Lahore?",
        answer:
          "Not in the GCU Lahore table used here. Only an A+ earns 4.00; an A is worth 3.70. That surprises students used to tables where A is 4.00, and it is why a generic calculator can overstate a GCU GPA.",
      },
      {
        question: "Is this the Government College University Lahore (GCU) calculator?",
        answer:
          "Yes. This page is for Government College University Lahore. Government College University Faisalabad has its own page, because its grade table is not the same.",
      },
      {
        question: "How do I calculate my GCU CGPA?",
        answer:
          "Multiply each semester's GPA by its credit hours, add the results and divide by the total credit hours. The CGPA tab on this page does this when you enter each semester's GPA and credit hours.",
      },
    ],
  },

  // "karachi university gpa" position 1.8; "gpa calculator karachi university" 45 (position 48); "ku gpa calculator" 24 (position 59).
  "karachi/university-of-karachi": {
    h1: "University of Karachi (KU) GPA Calculator & CGPA Calculator",
    heroDescription:
      "Free Karachi University (KU) GPA calculator and CGPA calculator. A+ and A are both 4.00, and there are no minus grades in this table.",
    metaTitle: "Karachi University GPA Calculator & CGPA Calculator",
    metaDescriptions: [
      "Free Karachi University (KU) GPA calculator and CGPA calculator. Uses the KU grade table (A+ and A = 4.00, B+ = 3.50, no minus grades).",
      "Free Karachi University (KU) GPA and CGPA calculator using the KU grade table: A+ and A = 4.00, B+ = 3.50.",
      "Free Karachi University (KU) GPA and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A+" },
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 4, grade: "B" },
      { creditHours: 2, grade: "C+" },
    ],
    secondSemester: { gpa: 3.3, creditHours: 15 },
    extraFaq: [
      {
        question: "Is KU the University of Karachi?",
        answer:
          "Yes. KU is the usual short name for the University of Karachi, which students also search for as Karachi University. This page uses the grade table recorded for the University of Karachi. Other Karachi universities have their own pages.",
      },
      {
        question: "Does Karachi University have minus grades like A- or B-?",
        answer:
          "Not in the table used here. The grades are A+, A, B+, B, C+, C, D and F, so a B+ is worth 3.50 and a B is worth 3.00.",
      },
      {
        question: "Is there a KU GPA calculator for marks?",
        answer:
          "This page calculates GPA and CGPA from grades. The Karachi University table here has no marks ranges recorded, so pick each course's grade directly in the calculator.",
      },
    ],
  },

  // "gpa calculator uol" 28 (position 58); "uol cgpa calculator" 22 (position 54).
  "lahore/university-of-lahore": {
    h1: "University of Lahore (UOL) GPA Calculator & CGPA Calculator",
    heroDescription:
      "Free UOL GPA calculator and UOL CGPA calculator for The University of Lahore. In this table A is 4.00, A- is 3.75 and B+ is 3.50.",
    metaTitle: "UOL GPA Calculator & CGPA Calculator (University of Lahore)",
    metaDescriptions: [
      "Free UOL GPA calculator and CGPA calculator for the University of Lahore. Uses the UOL table (A = 4.00, A- = 3.75, B+ = 3.50).",
      "Free UOL GPA and CGPA calculator for the University of Lahore: A = 4.00, A- = 3.75, B+ = 3.50.",
      "Free UOL GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "A-" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 4, grade: "B" },
      { creditHours: 2, grade: "C+" },
    ],
    secondSemester: { gpa: 3.4, creditHours: 15 },
    extraFaq: [
      {
        question: "Is UOL the University of Lahore?",
        answer:
          "Yes. UOL is the usual short name for The University of Lahore. UOL Gujrat Campus and UOL Sargodha have their own pages, because their grade tables are recorded separately.",
      },
      {
        question: "What is an A- worth at UOL?",
        answer:
          "In the table used on this page an A- is worth 3.75. The UOL Gujrat Campus page records an A- as 3.67, so check which campus your result belongs to.",
      },
      {
        question: "How do I calculate my UOL CGPA?",
        answer:
          "Multiply each semester's GPA by its credit hours, add the results and divide by the total credit hours. The CGPA tab on this page does this for you.",
      },
    ],
  },

  // "uos grading system" 27 (position 9.9); "gpa calculator uos" 22 (position 49.5).
  "sargodha/university-of-sargodha": {
    h1: "University of Sargodha (UOS) GPA Calculator & CGPA Calculator",
    heroDescription:
      "Free UOS GPA calculator and CGPA calculator, with the UOS grading system laid out: A+ and A are 4.00, B+ is 3.50, and there are no minus grades.",
    metaTitle: "UOS GPA Calculator & CGPA Calculator",
    metaDescriptions: [
      "Free UOS GPA calculator and CGPA calculator for the University of Sargodha, with the UOS grading system (A+ and A = 4.00, B+ = 3.50).",
      "Free UOS GPA and CGPA calculator for the University of Sargodha: A+ and A = 4.00, B+ = 3.50.",
      "Free UOS GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A+" },
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 4, grade: "B" },
      { creditHours: 2, grade: "C+" },
    ],
    secondSemester: { gpa: 3.3, creditHours: 15 },
    extraFaq: [
      {
        question: "Is UOS the University of Sargodha?",
        answer:
          "Yes. UOS is the usual short name for the University of Sargodha. UOL Sargodha, the Sargodha campus of the University of Lahore, has its own page because it uses its own table.",
      },
      {
        question: "Does UOS have minus grades like A- or B-?",
        answer:
          "Not in the table used here. The grades are A+, A, B+, B, C+, C, D and F, so there is no A-, B- or C-.",
      },
      {
        question: "How do I calculate my UOS CGPA?",
        answer:
          "Multiply each semester's GPA by its credit hours, add the results and divide by the total credit hours. The CGPA tab on this page does this for you.",
      },
    ],
  },

  // Punjab University: 236 impressions, 2 clicks.
  "lahore/punjab-university": {
    h1: "Punjab University (PU) GPA Calculator & CGPA Calculator",
    heroDescription:
      "Free Punjab University GPA calculator and CGPA calculator for the University of the Punjab. A+ and A are both 4.00, and A- is 3.70.",
    metaTitle: "Punjab University GPA Calculator & CGPA Calculator",
    metaDescriptions: [
      "Free Punjab University (PU) GPA calculator and CGPA calculator. Uses the table with A+ and A = 4.00 and A- = 3.70, with the formulas explained.",
      "Free Punjab University (PU) GPA and CGPA calculator: A+ and A = 4.00, A- = 3.70.",
      "Free Punjab University (PU) GPA and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A+" },
      { creditHours: 3, grade: "A-" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 4, grade: "B" },
      { creditHours: 2, grade: "C+" },
    ],
    secondSemester: { gpa: 3.4, creditHours: 15 },
    extraFaq: [
      {
        question: "Is this the University of the Punjab (PU) calculator?",
        answer:
          "Yes. Students search for it as Punjab University or PU. This page is for the University of the Punjab in Lahore.",
      },
      {
        question: "Which grades are worth 4.00 at Punjab University?",
        answer: "A+ and A are both worth 4.00 in the table used here. An A- is worth 3.70 and a B+ is worth 3.30.",
      },
      {
        question: "Is there a D+ grade at Punjab University?",
        answer:
          "Not in the table used here. After C- (1.70) the next grade is D (1.00), and then F (0.00).",
      },
    ],
  },

  // IIUI: 126 impressions, 3 clicks. One of the few tables with marks ranges.
  "islamabad/iiui": {
    h1: "IIUI GPA Calculator & CGPA Calculator",
    heroDescription:
      "Free IIUI GPA calculator and CGPA calculator for the International Islamic University Islamabad. Type your marks and the grade fills in from the IIUI table.",
    metaTitle: "IIUI GPA Calculator & CGPA Calculator",
    metaDescriptions: [
      "Free IIUI GPA calculator and CGPA calculator for the International Islamic University Islamabad. Type your marks and the grade fills in.",
      "Free IIUI GPA and CGPA calculator. Enter your marks and the IIUI grade fills in.",
      "Free IIUI GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 3, grade: "B" },
      { creditHours: 3, grade: "C+" },
    ],
    secondSemester: { gpa: 3.2, creditHours: 15 },
    extraFaq: [
      {
        question: "Is this the IIUI GPA calculator?",
        answer:
          "Yes. This page is for the International Islamic University Islamabad (IIUI). It uses the grade table recorded for IIUI, which includes marks ranges for each grade.",
      },
      {
        question: "Can I enter my marks at IIUI instead of picking a grade?",
        answer:
          "Yes. This table has marks ranges, so type your marks in the Marks box and the grade fills in. Only a small share of the universities on this site have marks ranges recorded.",
      },
      {
        question: "Does IIUI have minus grades like A- or B-?",
        answer:
          "Not in the table used here. The grades are A, B+, B, C+, C, D+, D and F, so a B+ is worth 3.50.",
      },
    ],
  },

  "kampala/makerere-university": {
    h1: "Makerere University GPA & CGPA Calculator",
    heroDescription:
      "Free Makerere University GPA and CGPA calculator on the 5.0 scale. Type your marks and the grade fills in from Makerere's own table.",
    metaTitle: "Makerere University GPA & CGPA Calculator",
    metaDescriptions: [
      "Free Makerere University GPA and CGPA calculator on the 5.0 scale. Enter your marks and the grade fills in: A+ and A are 5.0, D is 2.0.",
      "Free Makerere University GPA and CGPA calculator on the 5.0 scale. Enter your marks and the grade fills in.",
      "Free Makerere University GPA and CGPA calculator on the 5.0 scale.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A" },
      { creditHours: 4, grade: "B+" },
      { creditHours: 3, grade: "B" },
      { creditHours: 3, grade: "C+" },
      { creditHours: 2, grade: "A+" },
    ],
    secondSemester: { gpa: 4.1, creditHours: 18 },

    // The lowest-pass and percentage questions are replaced by fuller written
    // ones below (they cover the 50 mark pass line and the 10-point warning).
    skipFaq: ["lowestPass", "percentage"],

    sections: [
      {
        id: "grading-explained",
        heading: "How Makerere University grading works",
        paragraphs: [
          "At Makerere University every course is marked out of 100. Your overall mark in a course becomes a letter grade, and each letter carries grade points on a 5.0 scale. A mark of 85 is an A, worth 5.0 grade points. A mark of 72 is a B, worth 4.0.",
          "A+ (90 to 100 marks) and A (80 to 89) are both worth 5.0, so the top of the scale is reached from 80 marks. D (50 to 54) is the lowest passing grade, and anything below 50 is a fail worth 0.",
          "Courses are counted in credit units, usually between 2 and 5 per course. Makerere defines the grade points of a course as its credit units multiplied by the grade value, and counts a course as earned credit when you get a D or higher. The calculator above adds up the grade points for the semester and divides by the total credit units, which is the standard GPA method.",
        ],
        source: MAKERERE_POLICY_MANUAL,
      },
      {
        id: "degree-classes",
        heading: "Makerere degree classification by CGPA",
        paragraphs: [
          "In the final year Makerere awards a classified degree, decided by your cumulative grade point average (CGPA). These are the bands in Makerere's Academic Policies Manual:",
        ],
        table: {
          caption: "Makerere degree classes by CGPA",
          head: ["Class", "CGPA"],
          rows: [
            ["First Class", "4.40 - 5.00"],
            ["Second Class, Upper Division", "3.60 - 4.39"],
            ["Second Class, Lower Division", "2.80 - 3.59"],
            ["Pass", "2.00 - 2.79"],
          ],
        },
        links: [
          {
            label: "See what you need next semester",
            href: routes.targetPlannerFor({ citySlug: "kampala", universitySlug: "makerere-university" }),
          },
        ],
        source: MAKERERE_POLICY_MANUAL,
      },
      {
        id: "fails-and-retakes",
        heading: "Failed a course or want a better mark at Makerere?",
        paragraphs: [
          "Under Makerere's Academic Policies Manual, an undergraduate needs at least 50% to pass a course. A student who fails, or whose CGPA falls below 2.0, is placed on probation: they can move on to the next semester or year but must retake the failed course when it is next offered. A student can also retake a course to improve a low pass grade, except a course where they already earned 5.0.",
          "When a course is retaken, the better of the two grades is used in your CGPA. A student cannot carry more than five retake courses at a time. If you disagree with a result, an appeal must be made in writing within 30 days of the final results being published. Postgraduate rules differ: the pass mark is 60% and the probation CGPA is 3.0.",
        ],
        links: [
          { label: "How to calculate GPA and CGPA", href: routes.howToCalculateGpa() },
          { label: "GPA vs CGPA", href: routes.gpaVsCgpa() },
          { label: "CGPA full form and meaning", href: routes.cgpaFullForm() },
        ],
        source: MAKERERE_GRADING_PAGE,
      },
    ],

    extraFaq: [
      {
        question: "What is the lowest passing grade at Makerere University?",
        answer:
          "D is the lowest passing grade in Makerere's grading table: 50 to 54 marks, worth 2.0 grade points. The pass mark for an undergraduate course is 50%, and anything below 50 is a fail worth 0. For postgraduate courses the pass mark is 60%. Courses where you get a D or higher count as earned credit.",
      },
      {
        question: "Are A+ and A both worth 5.0 at Makerere?",
        answer:
          "Yes. A+ (90 to 100 marks) and A (80 to 89 marks) are both worth 5.0 grade points on Makerere's scale, so neither can raise your GPA above 5.0. Makerere describes A+ as exceptional and A as excellent.",
      },
      {
        question: "What CGPA do I need for a First Class degree at Makerere?",
        answer:
          "Makerere's Academic Policies Manual sets First Class at a CGPA of 4.40 to 5.00, Second Class Upper Division at 3.60 to 4.39, Second Class Lower Division at 2.80 to 3.59 and Pass at 2.00 to 2.79. To see what your next semester must deliver, use the Target GPA calculator.",
      },
      {
        question: "What is a credit unit at Makerere, and what do I enter in the calculator?",
        answer:
          "A credit unit is the weight Makerere gives a course, usually between 2 and 5. Grade points for a course are its credit units multiplied by the grade value. In the calculator, type each course's credit units in the Credit hours box; the calculator treats them the same way.",
      },
      {
        question: "How do I work out my Makerere GPA from my marks?",
        answer:
          "Look up the letter grade for each course mark in the table (for example 85 marks is an A, worth 5.0), multiply the grade points by the course's credit units, add those results up for the semester, then divide by the total credit units. A 3-unit course with an A adds 15 grade points. In the calculator you can type your marks and the grade fills in.",
      },
      {
        question: "Does Makerere have E or E- grades?",
        answer:
          "The grading table in Makerere's 2025 Academic Policies Manual has no E or E- grade: marks below 50 are a fail worth 0 grade points. The Grading page on Makerere's website lists E (45 to 49 marks) and E- (40 to 44 marks) as well, but this calculator follows the policy manual. If your own transcript shows an E, message us on WhatsApp and we will check it.",
      },
      {
        question: "What happens if I fail a course at Makerere?",
        answer:
          "An undergraduate needs 50% to pass a course. If you fail, or your CGPA drops below 2.0, you are placed on probation: you can move on, but you must retake the failed course when it is next offered. When a course is retaken, the better of the two grades counts in your CGPA, and you cannot hold more than five retake courses at a time. Confirm the details with your faculty.",
      },
      {
        question: "What is a conceded pass at Makerere?",
        answer:
          "A conceded pass is a one-time, discretionary pass for a final-year undergraduate whose mark in a course is 45 to 49% after three attempts and whose CGPA is at least 2.0. It is recorded on the transcript as \"CP\" with the true mark, and it can be awarded only once in a student's programme. Ask your faculty whether you qualify.",
      },
      {
        question: "How do I convert my Makerere CGPA to a percentage?",
        answer:
          "Makerere does not publish a CGPA to percentage conversion, because each course is marked out of 100 and then converted to grade points. The calculator on this page shows an approximate percentage (CGPA divided by 5.00, times 100), so a 4.00 CGPA is about 80%. Do not use conversion rules meant for a 10-point CGPA, such as multiplying by 9.5. For official documents, use what your transcript states.",
      },
      {
        question: "Where does this Makerere grade table come from, and does it cover every programme?",
        answer:
          "The table is Table 1 in section 26 of Makerere University's Academic Policies Manual (Revised Version 2025), checked on 22 November 2026 and cross-checked with the Grading page on mak.ac.ug. The manual gives one table for all courses, so if your programme or school publishes its own grading rules, those take priority. This is an independent student project, not a Makerere service.",
      },
    ],
  },
};

export interface CityFocus {
  metaTitle: string;
  metaDescriptions: string[];
  /** Short paragraph shown above the university list. */
  intro: string;
  /** Slug of the university the intro points to. */
  featuredUniversitySlug: string;
  featuredLabel: string;
  /** Extra written sections, shown after the grading overview. */
  sections?: FocusSection[];
  /** Questions about studying and grading in this city. */
  faq?: FaqItem[];
}

export const cityFocus: Record<string, CityFocus> = {
  islamabad: {
    metaTitle: "GPA Calculator for Islamabad Universities (NUST, IIUI)",
    metaDescriptions: [
      "GPA and CGPA calculators for Islamabad universities, starting with NUST. Each university uses its own grade table: at NUST a B+ is 3.50 and there are no minus grades.",
      "GPA and CGPA calculators for Islamabad universities, starting with NUST and its own grade table.",
      "GPA and CGPA calculators for Islamabad universities, each with its own grade table.",
    ],
    intro:
      "Islamabad students searching for a GPA calculator mostly want NUST, so its calculator comes first below. Every other Islamabad university has its own page, because grade points differ from one university to the next.",
    featuredUniversitySlug: "nust",
    featuredLabel: "Open the NUST GPA and CGPA calculator",

    sections: [
      {
        id: "islamabad-grade-tables",
        heading: "Why Islamabad universities need their own calculators",
        paragraphs: [
          "Universities in the same city do not share a grade table. At NUST a B+ is worth 3.50 and there are no minus grades. Another Islamabad university can give the same letter 3.33 and also have A- and B- grades. A calculator built for one table gives a different GPA on the other.",
          "Pick your university below and the calculator loads its own table. If you are at NUST, the NUST page also shows what each grade is worth per course and how a semester moves your CGPA.",
        ],
        links: [
          { label: "NUST GPA and CGPA calculator", href: routes.university("islamabad", "nust") },
          { label: "Target GPA calculator", href: routes.targetPlanner() },
          { label: "How to calculate GPA and CGPA", href: routes.howToCalculateGpa() },
        ],
      },
    ],
  },

  gujrat: {
    metaTitle: "GPA Calculator for Gujrat Universities (UOG, UOL)",
    metaDescriptions: [
      "GPA and CGPA calculators for Gujrat universities: University of Gujrat (UOG), UOL Gujrat Campus and Nawaz Sharif Medical College. Each uses its own grade table.",
      "GPA and CGPA calculators for University of Gujrat (UOG), UOL Gujrat Campus and NSMC. Each uses its own grade table.",
      "GPA and CGPA calculators for Gujrat universities, each with its own grade table.",
    ],
    intro:
      "Most students in Gujrat are at the University of Gujrat (UOG), so its calculator comes first below. UOL Gujrat Campus and Nawaz Sharif Medical College have their own pages, because their grade points are not the same as UOG's.",
    featuredUniversitySlug: "university-of-gujrat",
    featuredLabel: "Open the UOG GPA and CGPA calculator",
  },

  kampala: {
    metaTitle: "GPA Calculator for Kampala Universities (Makerere)",
    metaDescriptions: [
      "GPA and CGPA calculator for Kampala universities, starting with Makerere University. It uses Makerere's 5.0 grade table: A+ and A are 5.0, D is 2.0.",
      "GPA and CGPA calculator for Kampala universities, starting with Makerere University and its 5.0 grade table.",
      "GPA and CGPA calculator for Kampala universities, starting with Makerere University.",
    ],
    intro:
      "Kampala is Uganda's capital, and Makerere University's main campus is here, so its calculator comes first below. It uses Makerere's own 5.0 grade table, not the 4.0 scale used in Pakistan or the United States.",
    featuredUniversitySlug: "makerere-university",
    featuredLabel: "Open the Makerere GPA and CGPA calculator",

    sections: [
      {
        id: "five-point-scale",
        heading: "Why Kampala students need a 5.0 calculator",
        paragraphs: [
          "Makerere University grades on a 5.0 scale: an A+ or an A is worth 5.0 grade points, not 4.0. A generic 4.0 GPA calculator tops out at 4.0 and gives most grades different points, so a student with straight As would see 4.00 instead of 5.00.",
          "The Makerere calculator here uses the university's own grade table, including its marks bands, so you can type your marks and get the right grade and the right grade points.",
        ],
        links: [
          { label: "Makerere University calculator", href: routes.university("kampala", "makerere-university") },
        ],
      },
      {
        id: "what-you-can-do",
        heading: "What you can do with the Kampala calculators",
        paragraphs: [
          "Type your marks and the grade fills in from the table, then add each course's credit units to get your semester GPA. Use the CGPA tab to combine semesters, or the Target GPA calculator to see what you need next semester to reach a degree class.",
          "One warning: guides that convert CGPA to percentage by multiplying by 9.5 are for a CGPA out of 10, not for a Makerere CGPA out of 5.0.",
        ],
        links: [
          {
            label: "Target GPA calculator",
            href: routes.targetPlannerFor({ citySlug: "kampala", universitySlug: "makerere-university" }),
          },
          { label: "How to calculate GPA and CGPA", href: routes.howToCalculateGpa() },
          { label: "CGPA to percentage (10-point scale)", href: routes.cgpaToPercentage() },
        ],
      },
      {
        id: "other-universities",
        heading: "Studying at another university in Kampala?",
        paragraphs: [
          "Only Makerere University (Main Campus) is covered so far. If your university or campus is missing, message us on WhatsApp with its name and where it is, and we will check its grade table and add it.",
        ],
      },
    ],

    faq: [
      {
        question: "Which universities in Kampala have a GPA calculator here?",
        answer:
          "Makerere University (Main Campus) is covered so far, with its own 5.0 grade table and marks bands. If your university in Kampala is missing, message us on WhatsApp with its name and campus and we will check its grade table and add it.",
      },
      {
        question: "What GPA scale does Makerere University use?",
        answer:
          "Makerere uses a 5.0 scale. A+ (90 to 100 marks) and A (80 to 89 marks) are both worth 5.0, B+ is 4.5, B is 4.0, C+ is 3.5, C is 3.0, D+ is 2.5 and D is 2.0, the lowest pass. Anything below 50 is a fail worth 0.",
      },
      {
        question: "Can I use a 4.0 GPA calculator for Makerere?",
        answer:
          "No. A 4.0 calculator caps your result at 4.0 and gives most grades different points, so it would understate your GPA and put it on the wrong scale. Use a calculator built on Makerere's own 5.0 table, like the one on this site.",
      },
      {
        question: "How is GPA calculated at Makerere University?",
        answer:
          "Each course is marked out of 100 and converted to a letter grade and grade points. Multiply the grade points by the course's credit units, add up the results for the semester, then divide by the total credit units. The Makerere page on this site does this for you and fills in the grade when you type your marks.",
      },
      {
        question: "Is the Kampala GPA calculator free?",
        answer:
          "Yes. It is free, needs no account, and nothing you enter is saved or shared.",
      },
      {
        question: "Is this an official Makerere University service?",
        answer:
          "No. This is an independent student project. The Makerere grade table comes from the university's Academic Policies Manual (2025) and was checked on 22 November 2026, but you should confirm anything important with your faculty or the Academic Registrar's office.",
      },
    ],
  },
};
