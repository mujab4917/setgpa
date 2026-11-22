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
 * rules on mak.ac.ug/students/grading, which every number below is taken from.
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

    // The generated "lowest passing grade" question would name E- (the lowest
    // grade with points), but at Makerere D is the lowest pass. The minus-grade
    // and percentage questions are replaced by the written ones below.
    skipFaq: ["lowestPass", "minus", "percentage"],

    sections: [
      {
        id: "grading-explained",
        heading: "How Makerere University grading works",
        paragraphs: [
          "At Makerere University every course is marked out of 100. Your overall mark in a course becomes a letter grade, and each letter carries grade points on a 5.0 scale. A mark of 85 is an A, worth 5.0 grade points. A mark of 72 is a B, worth 4.0.",
          "A+ (90 to 100 marks) and A (80 to 89) are both worth 5.0, so the top of the scale is reached from 80 marks. D (50 to 54) is the lowest passing grade. E (45 to 49) is a marginal fail and E- (40 to 44) is a clear fail. Below 40 is an F, worth 0.",
          "Courses are counted in credit units, usually between 2 and 5 per course. Makerere defines the grade points of a course as its credit units multiplied by the grade value, and counts a course as earned credit when you get a D or higher. The calculator above adds up the grade points for the semester and divides by the total credit units, which is the standard GPA method.",
        ],
        source: MAKERERE_GRADING_PAGE,
      },
      {
        id: "degree-classes",
        heading: "Makerere degree classification by CGPA",
        paragraphs: [
          "In the final year Makerere awards a classified degree, decided by your cumulative grade point average (CGPA). These are the bands printed on Makerere's grading page:",
        ],
        table: {
          caption: "Makerere degree classes by CGPA",
          head: ["Class", "CGPA"],
          rows: [
            ["First Class", "4.40 - 5.00"],
            ["Second Class, Upper Division", "3.60 - 4.39"],
            ["Second Class, Lower Division", "2.80 - 3.59"],
          ],
        },
        links: [
          {
            label: "See what you need next semester",
            href: routes.targetPlannerFor({ citySlug: "kampala", universitySlug: "makerere-university" }),
          },
        ],
        source: MAKERERE_GRADING_PAGE,
      },
      {
        id: "fails-and-retakes",
        heading: "Failed a course or want a better mark at Makerere?",
        paragraphs: [
          "Makerere's grading page says a student who fails a course can still move on to the next semester or academic year, but must retake the failed course when it is next offered. Students may also re-sit an exam to improve a mark.",
          "If you disagree with a result, the page says an appeal must be made within 30 days of the results being displayed. Ask your faculty or the Academic Registrar's office how a retake or re-sit is recorded in your CGPA, because the grading page does not set that out.",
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
          "D is the lowest passing grade in Makerere's table: 50 to 54 marks, worth 2.0 grade points, described as a marginal pass. E (45 to 49 marks, 1.5 points) is a marginal fail, E- (40 to 44 marks, 1.0 point) is a clear fail, and anything below 40 is an F worth 0. Courses where you get a D or higher count as earned credit.",
      },
      {
        question: "Are A+ and A both worth 5.0 at Makerere?",
        answer:
          "Yes. A+ (90 to 100 marks) and A (80 to 89 marks) are both worth 5.0 grade points on Makerere's scale, so neither can raise your GPA above 5.0. Makerere describes A+ as exceptional and A as excellent.",
      },
      {
        question: "What CGPA do I need for a First Class degree at Makerere?",
        answer:
          "Makerere's grading page gives First Class as a CGPA of 4.40 to 5.00, Second Class Upper Division as 3.60 to 4.39 and Second Class Lower Division as 2.80 to 3.59. It gives no CGPA range for a Pass, so check your faculty's regulations for that. To see what your next semester must deliver, use the Target GPA calculator.",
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
        question: "Do E and E- grades count in my GPA at Makerere?",
        answer:
          "In the marks table on Makerere's grading page, E is worth 1.5 and E- is worth 1.0, and both are failing grades (marginal fail and clear fail). The grade point list elsewhere on the same page leaves E and E- out, so if you received one, check your transcript or ask the Academic Registrar's office how it is counted.",
      },
      {
        question: "What happens if I fail a course at Makerere?",
        answer:
          "According to Makerere's grading page, you can still progress to the next semester or academic year, but you must retake the failed course when it is next offered. Re-sitting an exam to improve a mark is also allowed, and an appeal against a result must be made within 30 days of the results being displayed. Confirm the details with your faculty.",
      },
      {
        question: "How do I convert my Makerere CGPA to a percentage?",
        answer:
          "Makerere's grading page does not print a CGPA to percentage conversion, because each course is marked out of 100 and then converted to grade points. The calculator on this page shows an approximate percentage (CGPA divided by 5.00, times 100), so a 4.00 CGPA is about 80%. Do not use conversion rules meant for a 10-point CGPA, such as multiplying by 9.5. For official documents, use what your transcript states.",
      },
      {
        question: "Where does this Makerere grade table come from, and does it cover every programme?",
        answer:
          "The table is copied from the Grading page on Makerere University's website (mak.ac.ug/students/grading), checked on 22 November 2026. The page gives one table and does not separate undergraduate from postgraduate courses, so if your programme publishes its own grading rules, those take priority. This is an independent student project, not a Makerere service.",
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
          "Makerere uses a 5.0 scale. A+ (90 to 100 marks) and A (80 to 89 marks) are both worth 5.0, B+ is 4.5, B is 4.0, C+ is 3.5, C is 3.0, D+ is 2.5 and D is 2.0, the lowest pass. E and E- are marginal and clear fails, and F is 0.",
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
          "No. This is an independent student project. The Makerere grade table is copied from the Grading page on Makerere's website and was checked on 22 November 2026, but you should confirm anything important with your faculty or the Academic Registrar's office.",
      },
    ],
  },
};
