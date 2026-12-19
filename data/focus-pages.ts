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
    sections: [
      {
        "id": "uog-rules",
        "heading": "UOG semester rules that affect your CGPA",
        "paragraphs": [
          "Passing a course needs 50% of the aggregate of midterm, sessional and final marks. GPA and CGPA are weighted by credit hours, and the minimum CGPA for a four-year undergraduate degree is 2.00 (2.50 for MPhil).",
          "If you repeat a course, the higher grade of the two attempts is the final grade. If you take a different course instead of the failed one, both grades appear. An F must be repeated, while C and D grades may be repeated to improve. Your CGPA also sets how many credit hours you can take: 2.50 or above allows up to 18, 2.00 to 2.49 up to 15, and 1.50 to 1.99 up to 12.",
          "The rules above come from the notifications on the UOG website (based on the HEC 2008 letter, with 2016 and 2017 notifications). UOG also publishes a 2025 revised version, so confirm any threshold with your department."
        ],
        "source": {
          "label": "University of Gujrat Semester System Rules & Notifications (uog.edu.pk)",
          "href": "https://uog.edu.pk/downloads/Semester_System_Rules_Notifications.pdf"
        }
      }
    ],
    extraFaq: [
      {
        question: `Is "UOG" the University of Gujrat?`,
        answer: `Yes. UOG is the usual short name for the University of Gujrat, which students also search for as Gujrat University. This page uses the grade table for the Hafiz Hayat Campus. Other Gujrat institutions, such as UOL Gujrat Campus, have their own pages because their grade points differ.`,
      },
      {
        question: `Has UOG changed its grading rules?`,
        answer: `UOG publishes its semester rules on uog.edu.pk, and revised semester-system rules from 2025 are listed there. The table on this page is the one students report on their result cards. If you were admitted recently, compare it with your department's notification before relying on a result.`,
      },
      {
        "question": "What CGPA do I need to graduate from UOG?",
        "answer": "A minimum CGPA of 2.00 for four-year undergraduate and BS degrees, according to the UOG semester system rules. Confirm against the latest notification for your batch."
      },
      {
        "question": "Which grade counts if I repeat a course at UOG?",
        "answer": "The higher grade of the two attempts is the final grade under the UOG semester rules. If you take a different course instead, both grades show on the transcript."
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
    ],
  },

  // "uet gpa calculator" 113 / "gpa calculator uet" 67 (position 5.7) / "cgpa calculator uet" 22 (position 62).
  "lahore/uet-lahore": {
    h1: "UET Lahore GPA Calculator & CGPA Calculator",
    heroDescription:
      "Free UET Lahore GPA calculator and UET CGPA calculator. Pick your grades and credit hours; A+ and A are both 4.00 and A- is 3.70 in this table.",
    metaTitle: "UET GPA Calculator: UET Lahore GPA & CGPA Calculator",
    metaDescriptions: [
      "Free UET GPA calculator and CGPA calculator for UET Lahore. A+ and A are 4.00, A- is 3.70, with repeat, warning and probation rules from the UET regulations.",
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
    sections: [
      {
        "id": "uet-grading-rules",
        "heading": "How UET Lahore grades and counts your results",
        "paragraphs": [
          "UET Lahore publishes grade points, not marks ranges: theory subjects are graded relatively, so there is no fixed marks-to-grade table. That means a calculator that asks for your marks would be guessing. Pick the letter grade on your result instead.",
          "GPA is the sum of grade points × credit hours divided by the credit hours of the semester. CGPA uses every subject up to that semester. A repeated subject's new grade replaces the earlier one, whether it is higher or lower, and the W and WF grades are left out of GPA."
        ],
        "table": {
          "caption": "UET Lahore grade points",
          "head": [
            "Grade",
            "Points"
          ],
          "rows": [
            [
              "A+ / A",
              "4.00"
            ],
            [
              "A-",
              "3.70"
            ],
            [
              "B+",
              "3.30"
            ],
            [
              "B",
              "3.00"
            ],
            [
              "B-",
              "2.70"
            ],
            [
              "C+",
              "2.30"
            ],
            [
              "C",
              "2.00"
            ],
            [
              "C-",
              "1.70"
            ],
            [
              "D+",
              "1.30"
            ],
            [
              "D",
              "1.00"
            ],
            [
              "F",
              "0.00"
            ]
          ]
        },
        "source": {
          "label": "UET Lahore Undergraduate Semester Regulations 2015 (iet.uet.edu.pk), read December 2026",
          "href": "https://iet.uet.edu.pk/gallery/UG_Sem_Regulations_2016.pdf"
        }
      },
      {
        "id": "uet-cgpa-limits",
        "heading": "CGPA limits at UET Lahore",
        "paragraphs": [
          "A semester GPA below 2.0 while your CGPA is still above 2.0 gives a warning. A CGPA below 2.0 after any semester puts you on probation, and two consecutive regular semesters on probation lead to separation.",
          "To graduate you need a CGPA of at least 2.0 and no outstanding compulsory subject with W, WF, I or F. Honours need a CGPA of 3.70 or more with no repeated subject, and the Dean's Honour Roll needs a semester GPA of 3.7 or more in at least 15 credit hours with no W, WF or F."
        ],
        "links": [
          {
            "label": "Check what CGPA you need",
            "href": "/target-planner"
          }
        ],
        "source": {
          "label": "UET Lahore Undergraduate Semester Regulations 2015 (iet.uet.edu.pk), read December 2026",
          "href": "https://iet.uet.edu.pk/gallery/UG_Sem_Regulations_2016.pdf"
        }
      }
    ],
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
      {
        "question": "Does UET Lahore grade on marks or on a curve?",
        "answer": "Theory subjects are graded relatively in the UET regulations, and no marks range is published for each letter. This is why the calculator takes your letter grade and credit hours, not your marks."
      },
      {
        "question": "If I repeat a subject at UET, which grade counts?",
        "answer": "The new grade replaces the earlier one in your GPA and CGPA, even when the new grade is lower. The transcript marks the repeated subject with an R."
      },
      {
        "question": "What CGPA do I need to graduate from UET Lahore?",
        "answer": "A minimum CGPA of 2.0, with no compulsory subject left at W, WF, I or F, according to the UET Lahore Undergraduate Semester Regulations 2015. Check your department for any newer notification."
      },
    ],
  },

  // Researched Dec 2026: FAST (official 2026 handbook), UCP (official regulations), COMSATS (official grade table).
  // "fast gpa calculator" ~1,300/mo and "ucp cgpa calculator" 1,600/mo in Semrush, no page ranking yet.
  "lahore/fast-nuces": {
    h1: "FAST NUCES GPA Calculator & CGPA Calculator (Lahore)",
    heroDescription:
      "Free FAST GPA calculator and CGPA calculator for FAST-NUCES. A+ and A are both 4.00, A- is 3.67 and a repeated course counts with its latest grade.",
    metaTitle: "FAST GPA Calculator & CGPA Calculator (NUCES)",
    metaDescriptions: [
      "Free FAST NUCES GPA and CGPA calculator: A+ and A are 4.00, A- is 3.67. Includes the official repeat, warning and Dean's List rules.",
      "Free FAST GPA calculator and CGPA calculator for FAST-NUCES: A+ and A = 4.00, A- = 3.67.",
      "Free FAST GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "A-" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 3, grade: "B" },
      { creditHours: 1, grade: "A+" },
    ],
    secondSemester: { gpa: 3.4, creditHours: 17 },
    sections: [
      {
        id: "fast-grade-rules",
        heading: "FAST grade points and rules from the 2026 handbook",
        paragraphs: [
          "FAST publishes grade points, not marks ranges, so this calculator takes your letter grade. SGPA is the sum of grade points × credit hours divided by the credits attempted in the semester, and CGPA is the same average across every course taken so far.",
          "Only the most recent grade of a repeated course counts in the CGPA, even if it is lower than the earlier attempt. A student may repeat any course to improve the CGPA. If you take a different course in place of a failed one, both grades count.",
        ],
        table: {
          caption: "FAST-NUCES grade points",
          head: ["Grade", "Points"],
          rows: [["A+ / A","4.00"],["A-","3.67"],["B+","3.33"],["B","3.00"],["B-","2.67"],["C+","2.33"],["C","2.00"],["C-","1.67"],["D+","1.33"],["D","1.00"],["F / FA","0.00"]],
        },
        source: { label: "FAST-NUCES Undergraduate Academic Rules and Regulations 2026 (nu.edu.pk), read December 2026", href: "https://nu.edu.pk/public/downloads/Academic_Rules_Handbook_2026.pdf" },
      },
      {
        id: "fast-cgpa-limits",
        heading: "FAST CGPA limits and lists",
        paragraphs: [
          "A CGPA below 2.00 at the end of a semester gives an academic warning, and three consecutive semesters below 2.00 close the admission. The minimum CGPA to graduate is 2.00.",
          "The Dean's List needs a semester GPA of 3.50 to 3.99 on the regular course load. The Rector's List needs a 4.00 SGPA with at least 30 credit hours. Graduation honours are by CGPA: 3.90 or more is Summa cum laude, 3.75 to 3.89 Magna cum laude and 3.60 to 3.74 Cum laude.",
          "W (withdrawn) appears on the transcript but does not affect the CGPA. FA means fail due to shortage of attendance.",
        ],
        links: [{ label: "Check what GPA you need", href: "/target-gpa-calculator" }],
        source: { label: "FAST-NUCES Undergraduate Academic Rules and Regulations 2026 (nu.edu.pk), read December 2026", href: "https://nu.edu.pk/public/downloads/Academic_Rules_Handbook_2026.pdf" },
      },
    ],
    extraFaq: [
      { question: "Is there a FAST GPA calculator and CGPA calculator?", answer: "Yes. This page is a free GPA and CGPA calculator for FAST-NUCES using the grade points in the official 2026 academic rules handbook. The handbook is issued centrally by NUCES and does not list different grade points for different campuses." },
      { question: "Is A+ worth more than A at FAST?", answer: "No. A+ and A are both 4.00 in the FAST-NUCES grade table. A- is 3.67 and B+ is 3.33." },
      { question: "If I repeat a course at FAST, which grade counts in my CGPA?", answer: "Only the most recent grade, even if it is lower than your earlier attempt. This is stated in the FAST-NUCES academic rules." },
      { question: "What CGPA does FAST need for a warning or graduation?", answer: "A CGPA below 2.00 at the end of a semester gives a warning, and the minimum CGPA to graduate is 2.00, according to the FAST-NUCES 2026 academic rules." },
      { question: "What SGPA do I need for the FAST Dean's List?", answer: "A semester GPA between 3.50 and 3.99 on the regular course load. A 4.00 SGPA with at least 30 credit hours is the Rector's List." },
    ],
  },

  "lahore/ucp-lahore": {
    h1: "UCP GPA Calculator & CGPA Calculator (University of Central Punjab)",
    heroDescription:
      "Free UCP GPA calculator and CGPA calculator for the University of Central Punjab. Uses the UCP grade points and explains the UCP warning, probation and repeat rules.",
    metaTitle: "UCP CGPA Calculator & GPA Calculator (Lahore)",
    metaDescriptions: [
      "Free UCP CGPA and GPA calculator for the University of Central Punjab: A- is 3.67, B+ is 3.33. Repeat, warning and probation rules from the UCP regulations.",
      "Free UCP CGPA and GPA calculator for the University of Central Punjab: A- is 3.67, B+ is 3.33. Repeat, warning and probation rules from the UCP.",
      "Free UCP CGPA calculator and GPA calculator: A- = 3.67, B+ = 3.33, with the UCP repeat rules.",
      "Free UCP CGPA calculator and GPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "A-" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 3, grade: "B" },
      { creditHours: 3, grade: "B-" },
    ],
    secondSemester: { gpa: 3.2, creditHours: 17 },
    sections: [
      {
        id: "ucp-grades",
        heading: "UCP grade points and how courses are graded",
        paragraphs: [
          "UCP grades relatively, so the regulations give points for each letter but no fixed marks range. Pick your letter grade and credit hours in the calculator. FA means fail because of attendance.",
          "The UCP regulations describe a D as poor but passing without listing a point value for it in the same table. If your result shows a D, confirm its value with your department.",
        ],
        table: {
          caption: "UCP grade points",
          head: ["Grade", "Points"],
          rows: [["A","4.00"],["A-","3.67"],["B+","3.33"],["B","3.00"],["B-","2.67"],["C+","2.33"],["C","2.00"],["C-","1.67"],["F / FA","0.00"]],
        },
        source: { label: "UCP Regulations 2025 v1.0 (ucp.edu.pk), read December 2026", href: "https://ucp.edu.pk/wp-content/uploads/2019/01/UCP-Regulations.pdf" },
      },
      {
        id: "ucp-cgpa-rules",
        heading: "UCP repeats, warnings and probation",
        paragraphs: [
          "An F must be repeated and both grades appear on the transcript. Up to six improvement courses are allowed within the normal degree duration, and the better grade counts toward the CGPA.",
          "An undergraduate CGPA below 2.00 gives a warning. Two consecutive warnings lead to one probation semester, and a CGPA still below 2.00 after it ends the programme. The minimum CGPA for the degree is 2.00, with a maximum duration of seven years.",
          "UCP medals (gold, silver, bronze for the top three of a batch) need a CGPA of at least 3.50, completion in four years, no repeats, no F and no transfer credits. MS and MPhil need a minimum 2.50 CGPA and PhD 3.00.",
        ],
        links: [{ label: "Check what GPA you need", href: "/target-gpa-calculator" }],
        source: { label: "UCP Regulations 2025 v1.0 (ucp.edu.pk), read December 2026", href: "https://ucp.edu.pk/wp-content/uploads/2019/01/UCP-Regulations.pdf" },
      },
    ],
    extraFaq: [
      { question: "Is this the UCP CGPA calculator for the University of Central Punjab?", answer: "Yes. This page is for the University of Central Punjab (UCP) in Lahore. It is a separate page from the University of the Punjab (Punjab University), which has its own grade table." },
      { question: "What is a B+ worth at UCP?", answer: "3.33 in the UCP grade table. A is 4.00, A- is 3.67, B is 3.00 and B- is 2.67." },
      { question: "If I improve a course at UCP, which grade counts?", answer: "The better grade counts toward your CGPA. UCP allows up to six improvement courses within the normal degree duration, and an F must be repeated with both grades shown on the transcript." },
      { question: "What CGPA does UCP require?", answer: "2.00 is the minimum for an undergraduate degree, and a CGPA below 2.00 gives a warning, according to the UCP regulations. Medals need at least 3.50." },
    ],
  },

  "islamabad/comsats-islamabad": {
    h1: "COMSATS GPA Calculator & CGPA Calculator (CUI Islamabad)",
    heroDescription: "Free COMSATS GPA calculator and CGPA calculator. It uses the COMSATS table: A- is 3.66, D+ is 1.30 and 85 marks is an A. Add your grades and credit hours.",
    metaTitle: "COMSATS GPA Calculator & CGPA Calculator",
    metaDescriptions: [
      "Free COMSATS GPA and CGPA calculator (CUI): A- is 3.66, D+ is 1.30, 85+ marks is an A. Marks table, CGPA formula and worked example.",
      "Free COMSATS GPA and CGPA calculator using the CUI table: A- is 3.66, D+ is 1.30.",
      "Free COMSATS GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "A-" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 3, grade: "B" },
      { creditHours: 1, grade: "A" },
    ],
    secondSemester: { gpa: 3.3, creditHours: 16 },
    sections: [
      {
        id: "comsats-marks-table",
        heading: "COMSATS marks, grades and points",
        paragraphs: [
          "The COMSATS grading table gives A- as 3.66 (not 3.67) and D+ as 1.30. The marks bands below are the ones approved by the Academic Council for Fall 2021 admissions and later, and the notification is addressed to all campuses of the CUI system. Earlier batches may have been graded under a different table.",
          "The notification also says that when the tenths digit of your marks is 5 or more, the marks are rounded up (70.5 becomes 71), and below 5 they are rounded down.",
        ],
        table: {
          caption: "COMSATS (CUI) grading criteria, Fall 2021 admissions onward",
          head: ["Marks", "Grade", "Points"],
          rows: [["85 and above","A","4.00"],["80 to 84","A-","3.66"],["75 to 79","B+","3.33"],["71 to 74","B","3.00"],["68 to 70","B-","2.66"],["64 to 67","C+","2.33"],["61 to 63","C","2.00"],["58 to 60","C-","1.66"],["54 to 57","D+","1.30"],["50 to 53","D","1.00"],["Below 50","F","0.00"]],
        },
        links: [{ label: "COMSATS vs other grade tables", href: "/guides/gpa-vs-cgpa" }],
        source: { label: "CUI Registrar Secretariat Notification, 18 November 2021, grading criteria approved by the Academic Council (comsats.edu.pk)", href: "http://ww2.comsats.edu.pk/qec/downloads/Notification4304.pdf" },
      },
    ],
    extraFaq: [
      { question: "Is A- 3.66 or 3.67 at COMSATS?", answer: "3.66. The COMSATS table approved for Fall 2021 admissions uses 3.66 for A-, 3.33 for B+ and 2.66 for B-, so a calculator that uses 3.67 will give a slightly higher GPA." },
      { question: "How many marks do I need for an A at COMSATS?", answer: "85 and above is an A (4.00). 80 to 84 is an A- (3.66) and 75 to 79 is a B+ (3.33). Marks with a tenths digit of 5 or more are rounded up first." },
      { question: "Is the grading table the same on every COMSATS campus?", answer: "The notification is addressed to all campus directors of the CUI system, so the table is central. COMSATS Islamabad follows the same grade points as the other COMSATS campuses." },
    ],
  },

  "lahore/comsats-lahore": {
    h1: "COMSATS Lahore GPA Calculator & CGPA Calculator",
    heroDescription: "Free COMSATS GPA calculator and CGPA calculator. It uses the COMSATS table: A- is 3.66, D+ is 1.30 and 85 marks is an A. Add your grades and credit hours.",
    metaTitle: "COMSATS Lahore GPA Calculator & CGPA Calculator",
    metaDescriptions: [
      "Free COMSATS GPA and CGPA calculator (CUI): A- is 3.66, D+ is 1.30, 85+ marks is an A. Marks table, CGPA formula and worked example.",
      "Free COMSATS GPA and CGPA calculator using the CUI table: A- is 3.66, D+ is 1.30.",
      "Free COMSATS GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "A-" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 3, grade: "B" },
      { creditHours: 1, grade: "A" },
    ],
    secondSemester: { gpa: 3.3, creditHours: 16 },
    sections: [
      {
        id: "comsats-marks-table",
        heading: "COMSATS marks, grades and points",
        paragraphs: [
          "The COMSATS grading table gives A- as 3.66 (not 3.67) and D+ as 1.30. The marks bands below are the ones approved by the Academic Council for Fall 2021 admissions and later, and the notification is addressed to all campuses of the CUI system. Earlier batches may have been graded under a different table.",
          "The notification also says that when the tenths digit of your marks is 5 or more, the marks are rounded up (70.5 becomes 71), and below 5 they are rounded down.",
        ],
        table: {
          caption: "COMSATS (CUI) grading criteria, Fall 2021 admissions onward",
          head: ["Marks", "Grade", "Points"],
          rows: [["85 and above","A","4.00"],["80 to 84","A-","3.66"],["75 to 79","B+","3.33"],["71 to 74","B","3.00"],["68 to 70","B-","2.66"],["64 to 67","C+","2.33"],["61 to 63","C","2.00"],["58 to 60","C-","1.66"],["54 to 57","D+","1.30"],["50 to 53","D","1.00"],["Below 50","F","0.00"]],
        },
        links: [{ label: "COMSATS vs other grade tables", href: "/guides/gpa-vs-cgpa" }],
        source: { label: "CUI Registrar Secretariat Notification, 18 November 2021, grading criteria approved by the Academic Council (comsats.edu.pk)", href: "http://ww2.comsats.edu.pk/qec/downloads/Notification4304.pdf" },
      },
    ],
    extraFaq: [
      { question: "Is A- 3.66 or 3.67 at COMSATS?", answer: "3.66. The COMSATS table approved for Fall 2021 admissions uses 3.66 for A-, 3.33 for B+ and 2.66 for B-, so a calculator that uses 3.67 will give a slightly higher GPA." },
      { question: "How many marks do I need for an A at COMSATS?", answer: "85 and above is an A (4.00). 80 to 84 is an A- (3.66) and 75 to 79 is a B+ (3.33). Marks with a tenths digit of 5 or more are rounded up first." },
      { question: "Is the grading table the same on every COMSATS campus?", answer: "The notification is addressed to all campus directors of the CUI system, so the table is central. COMSATS Lahore follows the same grade points as the other COMSATS campuses." },
    ],
  },

  "abbottabad/comsats-abbottabad": {
    h1: "COMSATS Abbottabad GPA Calculator & CGPA Calculator",
    heroDescription: "Free COMSATS GPA calculator and CGPA calculator. It uses the COMSATS table: A- is 3.66, D+ is 1.30 and 85 marks is an A. Add your grades and credit hours.",
    metaTitle: "COMSATS Abbottabad GPA Calculator & CGPA Calculator",
    metaDescriptions: [
      "Free COMSATS GPA and CGPA calculator (CUI): A- is 3.66, D+ is 1.30, 85+ marks is an A. Marks table, CGPA formula and worked example.",
      "Free COMSATS GPA and CGPA calculator using the CUI table: A- is 3.66, D+ is 1.30.",
      "Free COMSATS GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "A-" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 3, grade: "B" },
      { creditHours: 1, grade: "A" },
    ],
    secondSemester: { gpa: 3.3, creditHours: 16 },
    sections: [
      {
        id: "comsats-marks-table",
        heading: "COMSATS marks, grades and points",
        paragraphs: [
          "The COMSATS grading table gives A- as 3.66 (not 3.67) and D+ as 1.30. The marks bands below are the ones approved by the Academic Council for Fall 2021 admissions and later, and the notification is addressed to all campuses of the CUI system. Earlier batches may have been graded under a different table.",
          "The notification also says that when the tenths digit of your marks is 5 or more, the marks are rounded up (70.5 becomes 71), and below 5 they are rounded down.",
        ],
        table: {
          caption: "COMSATS (CUI) grading criteria, Fall 2021 admissions onward",
          head: ["Marks", "Grade", "Points"],
          rows: [["85 and above","A","4.00"],["80 to 84","A-","3.66"],["75 to 79","B+","3.33"],["71 to 74","B","3.00"],["68 to 70","B-","2.66"],["64 to 67","C+","2.33"],["61 to 63","C","2.00"],["58 to 60","C-","1.66"],["54 to 57","D+","1.30"],["50 to 53","D","1.00"],["Below 50","F","0.00"]],
        },
        links: [{ label: "COMSATS vs other grade tables", href: "/guides/gpa-vs-cgpa" }],
        source: { label: "CUI Registrar Secretariat Notification, 18 November 2021, grading criteria approved by the Academic Council (comsats.edu.pk)", href: "http://ww2.comsats.edu.pk/qec/downloads/Notification4304.pdf" },
      },
    ],
    extraFaq: [
      { question: "Is A- 3.66 or 3.67 at COMSATS?", answer: "3.66. The COMSATS table approved for Fall 2021 admissions uses 3.66 for A-, 3.33 for B+ and 2.66 for B-, so a calculator that uses 3.67 will give a slightly higher GPA." },
      { question: "How many marks do I need for an A at COMSATS?", answer: "85 and above is an A (4.00). 80 to 84 is an A- (3.66) and 75 to 79 is a B+ (3.33). Marks with a tenths digit of 5 or more are rounded up first." },
      { question: "Is the grading table the same on every COMSATS campus?", answer: "The notification is addressed to all campus directors of the CUI system, so the table is central. COMSATS Abbottabad follows the same grade points as the other COMSATS campuses." },
    ],
  },

  // GCUF: official "Semester Rules for Undergraduate Programs" (Fall 2025-26), read December 2026.
  "faisalabad/gcu-faisalabad": {
    h1: "GCUF GPA Calculator & CGPA Calculator (GC University Faisalabad)",
    heroDescription:
      "Free GCUF GPA calculator and CGPA calculator. GCUF grades A to F by marks band, so see the marks table, pass mark, repeat and probation rules below.",
    metaTitle: "GCUF GPA Calculator & CGPA Calculator (Marks Table)",
    metaDescriptions: [
      "Free GCUF GPA and CGPA calculator. GCUF grades: A is 80% and above (4.0), B 65 to 79, C 50 to 64, D 40 to 49. Pass mark, repeat and probation rules.",
      "Free GCUF GPA and CGPA calculator with the GCUF marks bands (A 80%+, B 65 to 79, C 50 to 64, D 40 to 49) and pass mark.",
      "Free GCUF GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "B" },
      { creditHours: 3, grade: "B" },
      { creditHours: 2, grade: "A" },
      { creditHours: 1, grade: "C" },
    ],
    secondSemester: { gpa: 3.1, creditHours: 16 },
    sections: [
      {
        id: "gcuf-grade-bands",
        heading: "GCUF grades and marks",
        paragraphs: [
          "GCUF's undergraduate semester rules grade each course in bands rather than with plus and minus letters: A is 80% and above, B is 65 to 79.99, C is 50 to 64.99, D is 40 to 49.99 and F is below 40. Grade points run from 4.0 for an A down through each band: B is 3 to 3.99, C is 2 to 2.99 and D is 1 to 1.99.",
          "The calculator above works from the lowest point value of each band (A 4.0, B 3.0, C 2.0, D 1.0), so a result with marks above the band floor can be slightly higher on your result card. Marks are rounded up to the next whole number, so 52.1 counts as 53. A D grade is a pass only in BS and Master programmes.",
        ],
        table: {
          caption: "GCUF marks bands and grade points",
          head: ["Marks", "Grade", "Grade points"],
          rows: [["80% and above", "A", "4.0"], ["65% to 79.99%", "B", "3.0 to 3.99"], ["50% to 64.99%", "C", "2.0 to 2.99"], ["40% to 49.99%", "D (BS and Master only)", "1.0 to 1.99"], ["Below 40%", "F", "0"]],
        },
        source: { label: "GCUF Semester Rules for Undergraduate Programs 2025 (Directorate of Undergraduate Studies), section 17.5, checked December 2026", href: "https://gcuf23f96798a0.blob.core.windows.net/blobgcuf23f96798a0/2026/06/final-semester-rules.pdf" },
      },
      {
        id: "gcuf-rules",
        heading: "GCUF pass mark, repeat and probation rules",
        paragraphs: [
          "The pass mark is 40% in each course, and theory and practical parts must each be passed. Engineering and Pharmacy programmes need 50%. A failed course must be repeated, and a course graded below C may be repeated to improve the grade. Both grades stay on the transcript, but only the better grade counts in the CGPA. You can take a course at most three times.",
          "After the first academic year your CGPA must be at least 1.70. A CGPA from 1.70 to under 2.00 means you are promoted on probation, and below 1.70 means you are dropped. You need a CGPA of at least 2.00 to complete the programme. A CGPA of 4.0 places you on the Honors List, and merit positions are decided by CGPA to four decimals.",
        ],
        links: [{ label: "Check what GPA you need", href: "/target-gpa-calculator" }],
        source: { label: "GCUF Semester Rules for Undergraduate Programs 2025, sections 14, 16 and 17, checked December 2026", href: "https://gcuf23f96798a0.blob.core.windows.net/blobgcuf23f96798a0/2026/06/final-semester-rules.pdf" },
      },
    ],
    extraFaq: [
      { question: "What is the pass mark at GCUF?", answer: "40% in each course for most programmes, and 50% for Engineering and Pharmacy. A D grade (40 to 49.99%) is a pass in BS and Master programmes." },
      { question: "What is the minimum CGPA at GCUF?", answer: "You need a CGPA of at least 1.70 after the first academic year (1.70 to under 2.00 means probation) and at least 2.00 to complete the programme." },
      { question: "Does GCUF count the better grade when you repeat a course?", answer: "Yes. Both grades stay on the transcript but only the better one counts in the CGPA. A course can be taken at most three times." },
      { question: "Does GCUF have plus and minus grades?", answer: "The undergraduate rules use bands A, B, C, D and F with grade points that rise with your marks inside each band, not A- or B+." },
    ],
  },

  // AIOU: official BS (ODL) prospectuses Autumn 2026 and Autumn 2023, read December 2026.
  "islamabad/aiou": {
    h1: "AIOU GPA Calculator & CGPA Calculator (Allama Iqbal Open University)",
    heroDescription:
      "Free AIOU GPA calculator and CGPA calculator. AIOU grades A, B, C and F by marks, with assignments 20%, quiz 30% and the final exam 50% for BS programmes.",
    metaTitle: "AIOU GPA Calculator & CGPA Calculator (BS Grading)",
    metaDescriptions: [
      "Free AIOU GPA and CGPA calculator. BS (ODL) grading: A is 80% and above (4.0), B 65 to 79 (3.0), C 50 to 64 (2.0). Pass mark and weightage explained.",
      "Free AIOU GPA and CGPA calculator with the BS (ODL) marks scale (A 80%+, B 65 to 79, C 50 to 64) and pass marks.",
      "Free AIOU GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "B" },
      { creditHours: 3, grade: "B" },
      { creditHours: 3, grade: "C" },
    ],
    secondSemester: { gpa: 3.0, creditHours: 15 },
    sections: [
      {
        id: "aiou-grade-scale",
        heading: "AIOU GPA scale for BS (ODL) programmes",
        paragraphs: [
          "For students enrolled under the GPA and CGPA scheme, the AIOU BS prospectus grades 80% to 100% as A (4), 65% to 79% as B (3), 50% to 64% as C (2) and below 50% as F (0). There are no plus or minus grades.",
          "Between 50% and 79% the prospectus converts each mark to a point value, rising about 0.067 per mark. The calculator above uses the band values (A 4.0, B 3.0, C 2.0), so use the table below if you want the exact figure for your marks. Students enrolled under the older grading scheme see letters only (A+ 80%+, A 70 to 79, B 60 to 69, C 50 to 59, D 40 to 49) with no grade points.",
        ],
        table: {
          caption: "AIOU BS (ODL) marks and GPA points",
          head: ["Marks", "GPA points"],
          rows: [["50", "2.00"], ["55", "2.34"], ["60", "2.67"], ["65", "3.01"], ["70", "3.34"], ["75", "3.68"], ["80 to 100", "4.00"]],
        },
        source: { label: "AIOU BS (ODL) Prospectus, Autumn 2026, pages vi to vii and x to xi (online.aiou.edu.pk), checked December 2026", href: "https://online.aiou.edu.pk/live_site/admission/Prospectus/Autumn_2026/BS%20ODL%20Final%20Prospectus%20(20082026).pdf" },
      },
      {
        id: "aiou-pass-marks",
        heading: "AIOU weightage, pass mark and re-sit rules",
        paragraphs: [
          "For BS, B.Ed and PGD courses from Spring 2023 onwards, assignments count for 20%, the quiz for 30% and the final exam for 50%. You pass with 50% overall, and the final exam needs at least 40%. For Autumn 2021 and 2022 the final-exam minimum was 50%. Teaching practice, research or capstone and long-term internship courses use their own formulas.",
          "Reappearing is offered only if you scored under 40 marks in the final exam, in the following consecutive semesters, and you must re-register for the failed course. If you scored 40 in the final exam but are below 50% overall, you fail and must re-register or re-admit. A BS runs a minimum of 8 semesters and a maximum of 8 years.",
        ],
        links: [{ label: "Check what GPA you need", href: "/target-gpa-calculator" }],
        source: { label: "AIOU BS (ODL) Prospectus, Autumn 2026 and Autumn 2023 (aiou.edu.pk), checked December 2026. Postgraduate programmes may differ.", href: "https://www.aiou.edu.pk/sites/default/files/2023-09/BS_ODL_Autumn23.pdf" },
      },
    ],
    extraFaq: [
      { question: "What is the pass mark at AIOU?", answer: "For BS programmes from Spring 2023, you need 50% overall and at least 40% in the final exam. Check your own prospectus for diploma, certificate and postgraduate programmes, which can differ." },
      { question: "How is the AIOU assignment and exam weightage split?", answer: "20% assignments, 30% quiz and 50% final exam for BS, B.Ed and PGD courses from Spring 2023." },
      { question: "How many grade points is 70% at AIOU?", answer: "About 3.34 on the BS (ODL) conversion, where 50 marks is 2.00 and 80 marks and above is 4.00." },
      { question: "Does AIOU have A- or B+ grades?", answer: "No. The BS (ODL) GPA scheme uses A, B, C and F only. Older students may be on a letter grading scheme with A+, A, B, C and D and no grade points." },
    ],
  },

  // Swat: Semester Regulations for Undergraduate Degree Programs (Fall 2024 onwards), notified 19 March 2025.
  "swat/university-of-swat": {
    h1: "University of Swat GPA Calculator & CGPA Calculator",
    heroDescription:
      "Free University of Swat GPA calculator and CGPA calculator. Swat converts each mark to a grade point on a scale of 1 to 4, so see the marks table and rules below.",
    metaTitle: "University of Swat GPA Calculator & CGPA Calculator",
    metaDescriptions: [
      "Free University of Swat GPA and CGPA calculator. 85+ is 4.0, 72 is 3.0, 60 is 2.0, 50 is 1.0. Marks table, pass mark, repeat and probation rules.",
      "Free University of Swat GPA and CGPA calculator with the official marks table (85+ = 4.0, 72 = 3.0, 60 = 2.0, 50 = 1.0).",
      "Free University of Swat GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "B" },
      { creditHours: 3, grade: "B" },
      { creditHours: 2, grade: "C" },
      { creditHours: 1, grade: "A" },
    ],
    secondSemester: { gpa: 3.2, creditHours: 16 },
    sections: [
      {
        id: "swat-marks-table",
        heading: "University of Swat marks to grade points",
        paragraphs: [
          "The University of Swat does not use plus and minus letters. Section 27 of its undergraduate semester regulations gives a grade point for each whole mark on a scale of 1 to 4: 85 and above is 4.0 (A), 72 to 84 is B (Very Good, 3.0 to 3.9), 60 to 71 is C (Good, 2.0 to 2.9), 50 to 59 is D (Fair, 1.0 to 1.9) and below 50 is F. Fractions are rounded to the nearest whole mark, so 49.5 counts as 50.",
          "The calculator above works from letter bands, so it uses the lowest point value of each band (A 4.0, B 3.0, C 2.0, D 1.0). If your marks are higher inside a band, use the table below for the exact figure.",
        ],
        table: {
          caption: "University of Swat marks and grade points",
          head: ["Marks", "Grade points"],
          rows: [["85 and above", "4.0"], ["84", "3.9"], ["82", "3.7"], ["80", "3.5"], ["78 to 79", "3.4"], ["76 to 77", "3.3"], ["74 to 75", "3.2"], ["73", "3.1"], ["72", "3.0"], ["71", "2.9"], ["60", "2.0"], ["59", "1.9"], ["50", "1.0"], ["Below 50", "0"]],
        },
        source: { label: "University of Swat Semester Regulations for Undergraduate Degree Programs (Fall 2024 onwards), section 27, approved by the 61st Syndicate on 28 Feb 2025, checked December 2026", href: "https://uswat.edu.pk/wp-content/uploads/2024/12/Semester-System-Regulations-for-Undergraduate-Degree-Program-Fall-2024-Onwards-Final-Version-1.pdf" },
      },
      {
        id: "swat-rules",
        heading: "University of Swat GPA formula, repeat and probation rules",
        paragraphs: [
          "GPA is the total of grade point times credit hours divided by the total credit hours, rounded to two decimals, and CGPA is the same average over all courses of all semesters (one decimal for the final semester). Withdrawn courses are not counted. Below 50% in a course is a fail.",
          "A failed course must be re-registered, and the new grade replaces the old one. You can also improve a grade in at most 6 courses of a four-year degree, with one attempt per course, and an improvement attempt makes you ineligible for a gold medal or merit certificate. If your CGPA falls below 2.0 you go on probation, and you need a CGPA of at least 2.0 to graduate. The gold medal needs the programme's highest CGPA with at least 3.0 in the first attempt.",
        ],
        links: [{ label: "Check what GPA you need", href: "/target-gpa-calculator" }],
        source: { label: "University of Swat Semester Regulations for Undergraduate Degree Programs (Fall 2024 onwards), sections 13, 14, 17, 19 and 29, checked December 2026", href: "https://uswat.edu.pk/wp-content/uploads/2025/03/University-of-Swat-Semester-Regulations-For-Undergraduate.pdf" },
      },
    ],
    extraFaq: [
      { question: "How many grade points is 80 marks at the University of Swat?", answer: "80 marks is 3.5 grade points. 85 and above is 4.0, 72 is 3.0, 60 is 2.0 and 50 is 1.0." },
      { question: "What is the pass mark at the University of Swat?", answer: "50%. Below 50% in a course is an F." },
      { question: "What CGPA do you need to graduate from the University of Swat?", answer: "A CGPA of at least 2.0 out of 4.0. Below 2.0 puts you on probation." },
      { question: "What happens when you repeat a course at the University of Swat?", answer: "A repeated failed course gets a new grade that replaces the old one. Improvement attempts are limited to 6 courses in a four-year degree and the old grade stays if you do not improve." },
    ],
  },

  // UOL Gujrat: follows the UOL Student Handbook policy (no separate Gujrat table published).
  "gujrat/uol-gujrat": {
    h1: "UOL Gujrat GPA Calculator & CGPA Calculator (University of Lahore Gujrat Campus)",
    heroDescription:
      "Free UOL Gujrat GPA calculator and CGPA calculator using the University of Lahore grading policy, with the marks table, repeat and probation rules below.",
    metaTitle: "UOL Gujrat GPA Calculator & CGPA Calculator (Marks Table)",
    metaDescriptions: [
      "Free UOL Gujrat GPA and CGPA calculator using the University of Lahore policy: 85%+ is A (4.0), 80 to 84 is A- (3.75), 50 is D (1.0). Repeat and probation rules.",
      "Free UOL Gujrat GPA and CGPA calculator using the University of Lahore policy: 85%+ is A (4.0), 80 to 84 is A- (3.75), 50 is D (1.0).",
      "Free UOL Gujrat GPA and CGPA calculator with the University of Lahore marks table (85%+ = 4.0, 50% = 1.0).",
      "Free UOL Gujrat GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 3, grade: "B" },
      { creditHours: 2, grade: "A-" },
      { creditHours: 1, grade: "C+" },
    ],
    secondSemester: { gpa: 3.2, creditHours: 16 },
    sections: [
      {
        id: "uol-gujrat-marks-table",
        heading: "University of Lahore marks and grade points",
        paragraphs: [
          "The University of Lahore publishes one grading policy for its semester system in the UOL Student Handbook: 85% and above is an A worth 4.00 and 50% is a D worth 1.00, with plus and minus grades in between. The Gujrat campus is part of the University of Lahore and this page uses that table. The handbook does not publish a separate Gujrat table, so confirm with your department if your result card differs.",
        ],
        table: {
          caption: "University of Lahore marks and grade points",
          head: ["Marks", "Grade", "Grade points"],
          rows: [["85 and above", "A", "4.00"], ["80 to 84", "A-", "3.75"], ["75 to 79", "B+", "3.50"], ["70 to 74", "B", "3.00"], ["65 to 69", "C+", "2.50"], ["60 to 64", "C", "2.00"], ["55 to 59", "D+", "1.50"], ["50 to 54", "D", "1.00"], ["Below 50", "F", "0.00"]],
        },
        source: { label: "University of Lahore Student Handbook, Semester Rules and Regulations, pages 9 to 12 (virtual.uol.edu.pk, Feb 2026), checked December 2026", href: "https://virtual.uol.edu.pk/sites/default/files/2026-02/Student_Handbook.pdf" },
      },
      {
        id: "uol-gujrat-rules",
        heading: "UOL repeat, probation and graduation rules",
        paragraphs: [
          "SGPA is the sum of credit hours times grade points divided by the semester's credit hours, and CGPA applies the same formula across all semesters. An F must be repeated and stays on the transcript. An undergraduate may repeat a course graded below C and only the better grade counts in the CGPA, with fewer than 6 repeats in an eight-semester degree.",
          "Undergraduates are on probation when their CGPA is below 2.0, and a BS needs a CGPA of at least 2.00 to graduate. There are no supplementary exams in the semester system, an incomplete (I) lasts one semester and becomes an F if unresolved, and medals and positions go to students who passed courses on the first attempt.",
        ],
        links: [{ label: "Check what GPA you need", href: "/target-gpa-calculator" }],
        source: { label: "University of Lahore Student Handbook, sections 8, 10, 12, 13 and 17, checked December 2026", href: "https://virtual.uol.edu.pk/sites/default/files/2026-02/Student_Handbook.pdf" },
      },
    ],
    extraFaq: [
      { question: "Does UOL Gujrat use the same grading as the University of Lahore?", answer: "This page uses the University of Lahore grading policy from the UOL Student Handbook. The handbook does not publish a separate Gujrat table, so check with your department if your result differs." },
      { question: "What is the pass mark at UOL Gujrat?", answer: "50%. Marks from 50 to 54 earn a D (1.00) and below 50 is an F." },
      { question: "What CGPA do you need to graduate from UOL?", answer: "At least 2.00 for BS programmes. An undergraduate CGPA below 2.0 means probation." },
    ],
  },

  // NED: Revised Notification No. Acad/34(88)/4155 dated 13 Jan 2025 (Semester System Regulations, Programmes-2024).
  "karachi/ned-university": {
    h1: "NED GPA Calculator & CGPA Calculator (NED University Karachi)",
    heroDescription:
      "Free NED GPA calculator and CGPA calculator using the official NED marks table: A+ is 94 to 100, A is 85 to 93 and both are 4.0. Repeat, probation and merit rules are below.",
    metaTitle: "NED GPA Calculator & CGPA Calculator (Marks Table)",
    metaDescriptions: [
      "Free NED GPA and CGPA calculator with the official NED marks table: A+ 94-100 and A 85-93 are 4.0, A- is 3.7. Repeat, probation and merit rules.",
      "Free NED GPA and CGPA calculator with the official marks table (A+ 94-100, A 85-93, A- 80-84 = 3.7).",
      "Free NED GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "A-" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 3, grade: "B" },
      { creditHours: 1, grade: "A+" },
    ],
    secondSemester: { gpa: 3.3, creditHours: 17 },
    sections: [
      {
        id: "ned-marks-table",
        heading: "NED marks and grade points",
        paragraphs: [
          "NED's semester regulations give a marks range for every grade. A+ (94 to 100) and A (85 to 93) are both worth 4.0, so there is no extra reward for an A+ in the GPA. D (50 to 53) is the lowest passing grade and anything below 50 is an F. GPA and CGPA are the sum of credit hours times grade points divided by the total credit hours. F courses stay in the total until they are replaced.",
        ],
        table: {
          caption: "NED marks, grades and grade points",
          head: ["Marks", "Grade", "Grade points"],
          rows: [["94 to 100", "A+", "4.0"], ["85 to 93", "A", "4.0"], ["80 to 84", "A-", "3.7"], ["75 to 79", "B+", "3.4"], ["70 to 74", "B", "3.0"], ["67 to 69", "B-", "2.7"], ["64 to 66", "C+", "2.4"], ["60 to 63", "C", "2.0"], ["57 to 59", "C-", "1.7"], ["54 to 56", "D+", "1.4"], ["50 to 53", "D", "1.0"], ["Below 50", "F", "0.0"]],
        },
        source: { label: "NED Regulations for the Semester System (BE/BS/B.Arch), Revised Notification No. Acad/34(88)/4155, 13 Jan 2025, section 7.10, checked December 2026", href: "https://reg.neduet.edu.pk/sites/default/files/Registrar/Regulations/Revised_Notification-4155.pdf" },
      },
      {
        id: "ned-rules",
        heading: "NED repeat, probation and merit rules",
        paragraphs: [
          "You can repeat a failed course, or any course to improve your CGPA, and the better grade is the one considered. Improvement is allowed only until a provisional certificate or degree is issued, within two weeks of the result and within the seven-year limit. W and WU grades are not counted in the GPA.",
          "If your CGPA is below 2.00 after the first-year fall semester you are on probation in the spring. If it is still below 2.00 afterwards you cannot register for the next semester until it reaches 2.00. To graduate you must pass all courses with a CGPA of at least 2.0.",
          "Each discipline gives three merit positions by overall CGPA to three decimals, but only to students who passed every exam in one attempt and graduated with their batch. Ties are broken by the number of A+ grades. The Gold Medal goes to first position only.",
        ],
        links: [{ label: "Check what GPA you need", href: "/target-gpa-calculator" }],
        source: { label: "NED semester regulations, sections 6.3, 8.4, 11 and 12, and the NED Students' Hand Book 2026 (merit and gold medal), checked December 2026", href: "https://www.neduet.edu.pk/sites/default/files/users/student_affairs/Student_Hand_Book_2026.pdf" },
      },
    ],
    extraFaq: [
      { question: "What marks is an A at NED?", answer: "85 to 93 is an A and 94 to 100 is an A+. Both are worth 4.0 grade points." },
      { question: "What CGPA do you need to graduate from NED?", answer: "At least 2.0, with all prescribed courses passed." },
      { question: "If you repeat a course at NED, which grade counts?", answer: "The better grade is considered for the GPA and CGPA. A failed course stays in the total until it is replaced." },
      { question: "What is the lowest passing grade at NED?", answer: "D, which is 50 to 53 marks and 1.0 grade points. Below 50 marks is an F." },
    ],
  },

  // AWKUM: Semester Rules and Regulations for Undergraduate Programs (students admitted Fall 2016 onwards).
  "mardan/awkum-mardan": {
    h1: "AWKUM GPA Calculator & CGPA Calculator (Abdul Wali Khan University Mardan)",
    heroDescription:
      "Free AWKUM GPA calculator and CGPA calculator. AWKUM converts every mark to a grade point: 50 marks is 2.00, 70 is 3.00 and 90 or more is 4.00.",
    metaTitle: "AWKUM GPA Calculator & CGPA Calculator (Marks Table)",
    metaDescriptions: [
      "Free AWKUM GPA and CGPA calculator with the official marks table: 50 marks = 2.00, 60 = 2.50, 70 = 3.00, 80 = 3.50, 90+ = 4.00. Pass mark and probation rules.",
      "Free AWKUM GPA and CGPA calculator with the official marks table: 50 marks = 2.00, 60 = 2.50, 70 = 3.00, 80 = 3.50, 90+ = 4.00.",
      "Free AWKUM GPA and CGPA calculator with the official marks table (50 = 2.00, 70 = 3.00, 90+ = 4.00).",
      "Free AWKUM GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "80-89" },
      { creditHours: 3, grade: "70-79" },
      { creditHours: 3, grade: "70-79" },
      { creditHours: 2, grade: "60-69" },
      { creditHours: 1, grade: "90+" },
    ],
    secondSemester: { gpa: 3.0, creditHours: 16 },
    sections: [
      {
        id: "awkum-marks-table",
        heading: "AWKUM marks to grade points",
        paragraphs: [
          "AWKUM does not use a letter table for grade points. Its undergraduate rules give a point value for every whole mark: below 50 is 0 (F), 50 is 2.00, and each mark above 50 adds 0.05 up to 89, with 90 to 100 worth 4.00. GPA is the sum of credit hours times grade points divided by the semester's credit hours, and CGPA uses the same formula across all semesters.",
          "The calculator above uses mark bands (90+, 80-89, 70-79, 60-69, 50-59) at the lowest point value of each band, so your exact figure is slightly higher if your mark is above the band floor. Use the table below for exact points.",
        ],
        table: {
          caption: "AWKUM marks and grade points",
          head: ["Marks", "Grade points"],
          rows: [["Below 50", "0 (F)"], ["50", "2.00"], ["55", "2.25"], ["60", "2.50"], ["65", "2.75"], ["70", "3.00"], ["75", "3.25"], ["80", "3.50"], ["85", "3.75"], ["89", "3.95"], ["90 to 100", "4.00"]],
        },
        source: { label: "AWKUM Semester Rules and Regulations for Undergraduate Programs, section 12 (students admitted Fall 2016 onwards), checked December 2026", href: "https://www.awkum.edu.pk/Downloads/Academics/UnderGrade-Semester-Rules.pdf" },
      },
      {
        id: "awkum-rules",
        heading: "AWKUM pass mark, repeat and probation rules",
        paragraphs: [
          "The pass mark is 50% in aggregate. Marks are split 20% for quizzes, attendance and assignments, 30% for the midterm and 50% for the final, and practicals must be passed separately. A course below 50% is repeated when it is next offered, and the new grade replaces the old one. You can also repeat a course to improve it if your marks were under 60%.",
          "A Bachelor's degree needs a CGPA of at least 2.00. Probation I applies when your GPA or CGPA falls below 2.00 (GPA only in the first two semesters), probation II after two consecutive semesters below 2.00, and you are dropped after three. Gold, silver and bronze medals go to the top three by CGPA in a discipline, but only to students who never failed or repeated a course.",
        ],
        links: [{ label: "Check what GPA you need", href: "/target-gpa-calculator" }],
        source: { label: "AWKUM Semester Rules and Regulations for Undergraduate Programs, sections 11 to 16 and 22, checked December 2026", href: "https://www.awkum.edu.pk/Downloads/Academics/UnderGrade-Semester-Rules.pdf" },
      },
    ],
    extraFaq: [
      { question: "How many grade points is 70 marks at AWKUM?", answer: "70 marks is 3.00 grade points. 50 is 2.00, 60 is 2.50, 80 is 3.50 and 90 or more is 4.00." },
      { question: "What is the pass mark at AWKUM?", answer: "50% in aggregate. Below 50% you must repeat the course." },
      { question: "What CGPA do you need to graduate from AWKUM?", answer: "At least 2.00. Below 2.00 means probation, and three consecutive semesters below 2.00 means being dropped." },
      { question: "Does AWKUM use letter grades like A and B+?", answer: "The undergraduate rules give grade points per mark, not per letter band, so this calculator uses mark bands instead of letters." },
    ],
  },

  // JSMU: MBBS Semester Rules 2018 (jsmu.edu.pk). No GPA scale published in the document.
  "karachi/jsmu-karachi": {
    h1: "JSMU GPA Calculator & CGPA Calculator (Jinnah Sindh Medical University)",
    heroDescription:
      "Free JSMU GPA calculator and CGPA calculator. JSMU has not published an official GPA scale, so check the MBBS pass-mark and attempt rules below before relying on a GPA.",
    metaTitle: "JSMU GPA Calculator & CGPA Calculator (MBBS Rules)",
    metaDescriptions: [
      "Free JSMU GPA and CGPA calculator. JSMU MBBS is pass/fail at 50% in theory and practical with no GPA scale; see the pass mark, attempts and promotion rules.",
      "Free JSMU GPA and CGPA calculator. JSMU MBBS is pass/fail at 50% in theory and practical with no GPA scale; see the pass mark, attempts and.",
      "Free JSMU GPA and CGPA calculator with the MBBS pass mark (50% theory and 50% practical) and attempt rules.",
      "Free JSMU GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 3, grade: "B" },
      { creditHours: 2, grade: "A" },
      { creditHours: 1, grade: "C" },
    ],
    secondSemester: { gpa: 3.2, creditHours: 16 },
    sections: [
      {
        id: "jsmu-mbbs-rules",
        heading: "JSMU MBBS pass marks, attempts and promotion",
        paragraphs: [
          "JSMU's MBBS semester rules (adopted 19 March 2018) describe a modular curriculum assessed by theory papers and practical OSPE or OSCE exams, with internal assessment worth 20% and the final university exam worth 80%. The document does not define a GPA or grade-point table, so the calculator on this page is a general tool and has not been checked against a JSMU GPA scale.",
          "You need 50% in theory and 50% in practical, separately, in each subject, and no grace marks are allowed. You cannot be promoted until all modules of the earlier semesters are passed, and you need 75% attendance to sit an exam. A student who fails the first four semester exams in three chances, or does not use them, may not continue medical education in Pakistan.",
          "Grading for nursing, physiotherapy, DPT, BDS and other allied health programmes is not covered by that document. Check the programme's own prospectus or your department.",
        ],
        links: [{ label: "Check what GPA you need", href: "/target-gpa-calculator" }],
        source: { label: "JSMU MBBS Semester Rules and Regulations 2018, adopted 19 March 2018 (jsmu.edu.pk), checked December 2026", href: "https://jsmu.edu.pk/assets/docs/MBBS%20Semester%20Rules%202018.pdf" },
      },
    ],
    extraFaq: [
      { question: "What is the pass mark at JSMU?", answer: "For MBBS, 50% in theory and 50% in practical, separately, in each subject. No grace marks are allowed." },
      { question: "Does JSMU use GPA?", answer: "The MBBS semester rules read for this page do not define a GPA scale. This calculator is a general tool and has not been checked against an official JSMU GPA table." },
      { question: "How many chances do you get in the JSMU MBBS first professional?", answer: "Three chances for the first four semester exams. A student who fails them or does not use the chances may not continue medical education in Pakistan, according to the 2018 MBBS Semester Rules." },
    ],
  },

  // UOG Sialkot: sourced facts about the sub-campus; no separate grading table is published.
  "sialkot/uog-sialkot": {
    h1: "UOG Sialkot GPA Calculator & CGPA Calculator (University of Gujrat Sialkot Campus)",
    heroDescription:
      "Free UOG Sialkot GPA calculator and CGPA calculator. The page explains what is known about the Sialkot sub-campus and where its rules come from.",
    metaTitle: "UOG Sialkot GPA Calculator & CGPA Calculator",
    metaDescriptions: [
      "Free UOG Sialkot GPA and CGPA calculator. See how the University of Gujrat Sialkot sub-campus relates to the University of Sialkot and which grading rules to check.",
      "Free UOG Sialkot GPA and CGPA calculator. See how the University of Gujrat Sialkot sub-campus relates to the University of Sialkot and which.",
      "Free UOG Sialkot GPA and CGPA calculator with notes on the sub-campus and its rules.",
      "Free UOG Sialkot GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 3, grade: "B" },
      { creditHours: 2, grade: "A" },
      { creditHours: 1, grade: "C" },
    ],
    secondSemester: { gpa: 3.2, creditHours: 16 },
    sections: [
      {
        id: "uog-sialkot-background",
        heading: "About the UOG Sialkot sub-campus",
        paragraphs: [
          "The University of Gujrat opened a Sialkot sub-campus in 2013 under a public-private partnership, and the Higher Education Commission issued a no-objection certificate for UOG's Sialkot and Lahore sub-campuses in 2016 covering computing, management and social sciences. In 2018 the Sialkot operation was chartered as the private University of Sialkot (University of Sialkot Act IX of 2018).",
          "No separate grading table has been published for the sub-campus, so the table in the calculator above is a general four-point scale and has not been checked against a handbook. If you studied under the University of Gujrat, check the University of Gujrat semester rules and your own result card. If you study at the University of Sialkot, use its own page.",
        ],
        links: [
          { label: "University of Sialkot page", href: "/universities/sialkot/university-of-sialkot" },
          { label: "University of Gujrat page", href: "/universities/gujrat/university-of-gujrat" },
        ],
        source: { label: "Dawn, 19 Aug 2016: HEC approves UOG's Lahore and Sialkot campuses; University of Sialkot Act IX of 2018, checked December 2026", href: "https://www.dawn.com/news/1278553/hec-approves-uogs-lahore-sialkot-campuses" },
      },
    ],
    extraFaq: [
      { question: "Is UOG Sialkot the same as the University of Sialkot?", answer: "The University of Gujrat ran a Sialkot sub-campus from 2013 under a public-private partnership, and the University of Sialkot was chartered as a separate private university in 2018. Check which one issues your degree." },
      { question: "Which grading rules does UOG Sialkot use?", answer: "No separate table has been published for the sub-campus. Check the University of Gujrat semester rules and your own result card." },
    ],
  },

  // FAST Karachi: same central FAST-NUCES handbook as Lahore (no campus-specific grading tables in the handbook).
  "karachi/fast-nuces-karachi": {
    h1: "FAST NUCES GPA Calculator & CGPA Calculator (Karachi)",
    heroDescription:
      "Free FAST GPA calculator and CGPA calculator for FAST-NUCES Karachi. A+ and A are both 4.00, A- is 3.67 and a repeated course counts with its latest grade.",
    metaTitle: "FAST Karachi GPA Calculator & CGPA Calculator",
    metaDescriptions: [
      "Free FAST NUCES Karachi GPA and CGPA calculator: A+ and A are 4.00, A- is 3.67. Includes the official repeat, warning and Dean's List rules.",
      "Free FAST Karachi GPA and CGPA calculator: A+ and A = 4.00, A- = 3.67.",
      "Free FAST Karachi GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "A-" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 3, grade: "B" },
      { creditHours: 1, grade: "A+" },
    ],
    secondSemester: { gpa: 3.4, creditHours: 17 },
    sections: [
      {
        id: "fast-khi-grade-rules",
        heading: "FAST grade points and rules from the 2026 handbook",
        paragraphs: [
          "FAST-NUCES publishes one undergraduate rulebook, issued centrally, and it has no separate grading table for the Karachi campus. The grade points below come from that handbook. FAST publishes grade points, not marks ranges, so this calculator takes your letter grade. SGPA is the sum of grade points times credit hours divided by the credits attempted in the semester, and CGPA is the same average across every course taken so far.",
          "Only the most recent grade of a repeated course counts in the CGPA, even if it is lower than the earlier attempt. A student may repeat any course to improve the CGPA. If you take a different course in place of a failed one, both grades count.",
        ],
        table: {
          caption: "FAST-NUCES grade points",
          head: ["Grade", "Points"],
          rows: [["A+ / A","4.00"],["A-","3.67"],["B+","3.33"],["B","3.00"],["B-","2.67"],["C+","2.33"],["C","2.00"],["C-","1.67"],["D+","1.33"],["D","1.00"],["F / FA","0.00"]],
        },
        source: { label: "FAST-NUCES Undergraduate Academic Rules and Regulations 2026 (nu.edu.pk), read December 2026", href: "https://nu.edu.pk/public/downloads/Academic_Rules_Handbook_2026.pdf" },
      },
      {
        id: "fast-khi-cgpa-limits",
        heading: "FAST CGPA limits and lists",
        paragraphs: [
          "A CGPA below 2.00 at the end of a semester gives an academic warning, and three consecutive semesters below 2.00 close the admission. The minimum CGPA to graduate is 2.00.",
          "The Dean's List needs a semester GPA of 3.50 to 3.99 on the regular course load. The Rector's List needs a 4.00 SGPA with at least 30 credit hours. Graduation honours are by CGPA: 3.90 or more is Summa cum laude, 3.75 to 3.89 Magna cum laude and 3.60 to 3.74 Cum laude.",
        ],
        links: [
          { label: "Check what GPA you need", href: "/target-gpa-calculator" },
          { label: "FAST Lahore page", href: "/universities/lahore/fast-nuces" },
        ],
        source: { label: "FAST-NUCES Undergraduate Academic Rules and Regulations 2026 (nu.edu.pk), read December 2026", href: "https://nu.edu.pk/public/downloads/Academic_Rules_Handbook_2026.pdf" },
      },
    ],
    extraFaq: [
      { question: "Does FAST Karachi use the same grading as FAST Lahore?", answer: "Yes. FAST-NUCES issues one undergraduate academic rules handbook centrally, and it does not list different grade points for different campuses." },
      { question: "Is A+ worth more than A at FAST?", answer: "No. A+ and A are both 4.00. A- is 3.67 and B+ is 3.33." },
      { question: "If I repeat a course at FAST, which grade counts in my CGPA?", answer: "Only the most recent grade, even if it is lower than your earlier attempt." },
    ],
  },

  // BZU: per-mark lookup labelled "Bahauddin Zakariya University Multan - Ready Reckoner" in the IMS Students Handbook 2023-24.
  "multan/bahauddin-zakariya-university": {
    h1: "BZU GPA Calculator & CGPA Calculator (Bahauddin Zakariya University Multan)",
    heroDescription:
      "Free BZU GPA calculator and CGPA calculator. BZU's ready reckoner converts marks to grade points: 50 marks is 2.0, 65 is 3.0 and 80 or more is 4.0.",
    metaTitle: "BZU GPA Calculator & CGPA Calculator (Marks Table)",
    metaDescriptions: [
      "Free BZU GPA and CGPA calculator with the BZU marks table: 50 marks = 2.0, 65 = 3.0, 80+ = 4.0. Pass mark 50%, with CGPA rules for graduation.",
      "Free BZU GPA and CGPA calculator with the marks table (50 = 2.0, 65 = 3.0, 80+ = 4.0).",
      "Free BZU GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "B" },
      { creditHours: 3, grade: "B" },
      { creditHours: 2, grade: "C" },
      { creditHours: 1, grade: "A" },
    ],
    secondSemester: { gpa: 3.1, creditHours: 16 },
    sections: [
      {
        id: "bzu-marks-table",
        heading: "BZU marks to grade points",
        paragraphs: [
          "The BZU ready reckoner has three letters: A for 80 and above (4.0), B for 65 to 79 and C for 50 to 64. Grade points are not flat inside a band. They rise with your marks: 50 is 2.0, 65 is 3.0 and 80 or more is 4.0, with a near-straight line in between. The passing mark for each undergraduate course is 50%.",
          "The calculator above works from the band floors (A 4.0, B 3.0, C 2.0), so use the table below for exact points. The table was found in the BZU Institute of Management Sciences students handbook, headed Bahauddin Zakariya University Multan, and other departments may apply their own scheme, so check your result card.",
        ],
        table: {
          caption: "BZU marks and grade points",
          head: ["Marks", "Grade points"],
          rows: [["50", "2.0"], ["55", "2.3"], ["60", "2.7"], ["65", "3.0"], ["70", "3.3"], ["75", "3.7"], ["79", "3.9"], ["80 and above", "4.0"], ["Below 50", "Fail"]],
        },
        source: { label: "BZU Institute of Management Sciences Students Handbook 2023-24, section 6 Grading Scheme (BZU Ready Reckoner), checked December 2026", href: "https://bzu.edu.pk/assets/imsdocs/IMS-Students-Handbook-2023-2024.pdf" },
      },
      {
        id: "bzu-cgpa-rules",
        heading: "BZU CGPA requirement for graduation",
        paragraphs: [
          "The BZU Prospectus 2025 states a minimum CGPA of 2.20 out of 4.0 at the end of the final semester for programmes such as BBA, BS FinTech and Supply Chain Management, along with at least 2.0 in each semester. Requirements differ by programme, and one departmental scheme of study lists 2.0, so confirm with your department.",
        ],
        links: [{ label: "Check what GPA you need", href: "/target-gpa-calculator" }],
        source: { label: "BZU Prospectus 2025 (programme entries), checked December 2026", href: "https://bzu.edu.pk/assets/pdf/prospectus_2025.pdf" },
      },
    ],
    extraFaq: [
      { question: "How many grade points is 70 marks at BZU?", answer: "About 3.3 on the BZU ready reckoner. 50 marks is 2.0, 65 is 3.0 and 80 or more is 4.0." },
      { question: "What is the pass mark at BZU?", answer: "50% for each undergraduate course." },
      { question: "What CGPA do you need to graduate from BZU?", answer: "Several programmes in the BZU Prospectus 2025 require a CGPA of at least 2.20 at the end of the final semester. It differs by programme, so confirm with your department." },
    ],
  },

  // Ziauddin: Undergraduate Semester System Policy 2025 (ZU/SSP/005 Rev 5). Excludes MBBS and BDS.
  "karachi/ziauddin-university": {
    h1: "Ziauddin University GPA Calculator & CGPA Calculator",
    heroDescription:
      "Free Ziauddin University GPA calculator and CGPA calculator using the official marks table: 85+ is A (4.00), 50 to 53 is D (1.00). MBBS and BDS are not graded this way.",
    metaTitle: "Ziauddin University GPA Calculator & CGPA Calculator",
    metaDescriptions: [
      "Free Ziauddin University GPA and CGPA calculator with the official marks table: 85+ = A 4.00, 80-84 = A- 3.66, 50-53 = D 1.00. Probation, repeat and Dean's List rules.",
      "Free Ziauddin University GPA and CGPA calculator with the official marks table: 85+ = A 4.00, 80-84 = A- 3.66, 50-53 = D 1.00.",
      "Free Ziauddin University GPA and CGPA calculator with the official marks table (85+ = 4.00, 50 = 1.00).",
      "Free Ziauddin University GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "A-" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 3, grade: "B" },
      { creditHours: 1, grade: "A" },
    ],
    secondSemester: { gpa: 3.3, creditHours: 16 },
    sections: [
      {
        id: "ziauddin-marks-table",
        heading: "Ziauddin University grading system",
        paragraphs: [
          "Ziauddin's Undergraduate Semester System Policy 2025 gives a marks range for every grade. 85 and above is an A (4.00) and 50 to 53 is a D (1.00), the lowest pass. Below 50 is an F. Marks are rounded to the nearest whole number, so 60.5 counts as 61, and the GPA is rounded to two decimals.",
          "GPA is the sum of grade point times credit hours divided by the semester's credit hours, and CGPA is the quality points of all courses divided by all credit hours. Grades I, W, X and S/US are not counted. This policy covers all undergraduate programmes except MBBS and BDS, so do not use this table for those degrees.",
        ],
        table: {
          caption: "Ziauddin University marks, grades and grade points",
          head: ["Marks", "Grade", "Grade points"],
          rows: [["85 and above", "A", "4.00"], ["80 to 84", "A-", "3.66"], ["75 to 79", "B+", "3.33"], ["71 to 74", "B", "3.00"], ["68 to 70", "B-", "2.66"], ["64 to 67", "C+", "2.33"], ["61 to 63", "C", "2.00"], ["58 to 60", "C-", "1.66"], ["54 to 57", "D+", "1.30"], ["50 to 53", "D", "1.00"], ["Below 50", "F", "0"]],
        },
        source: { label: "Ziauddin University Undergraduate Semester System Policy 2025 (ZU/SSP/005, Revision 5), Table 7, checked December 2026", href: "https://zu.edu.pk/wp-content/uploads/2026/03/ZU_Undergraduate-Semester-System-Policy-2025.pdf" },
      },
      {
        id: "ziauddin-rules",
        heading: "Ziauddin probation, repeat and Dean's List rules",
        paragraphs: [
          "You can repeat a course graded C or below, and only the better grade counts in your CGPA. An F must be repeated. A semester GPA below 2.0 puts you on first probation, a second consecutive one on second probation, and another below 2.0 while on second probation means dismissal. You need a CGPA of at least 2.00 to graduate.",
          "The Dean's Honor List needs a semester GPA of 3.75 or more on a full load, with every course taken for the first time and no F, W, I or X. The gold medal needs the batch's highest CGPA, at least 3.5, with no F or W ever and no improvement attempts. During summer or winter you can take up to 2 courses and 8 credit hours.",
        ],
        links: [{ label: "Check what GPA you need", href: "/target-gpa-calculator" }],
        source: { label: "Ziauddin University Undergraduate Semester System Policy 2025, sections 9, 12, 13, 19 and 28, checked December 2026", href: "https://zu.edu.pk/wp-content/uploads/2026/03/ZU_Undergraduate-Semester-System-Policy-2025.pdf" },
      },
    ],
    extraFaq: [
      { question: "What is the grading system at Ziauddin University?", answer: "A is 85 and above (4.00), A- is 80 to 84 (3.66), B+ 75 to 79 (3.33), B 71 to 74 (3.00), B- 68 to 70 (2.66), C+ 64 to 67 (2.33), C 61 to 63 (2.00), C- 58 to 60 (1.66), D+ 54 to 57 (1.30), D 50 to 53 (1.00) and F below 50." },
      { question: "What is the minimum CGPA to graduate from Ziauddin University?", answer: "2.00. A GPA below 2.0 in a semester means probation." },
      { question: "Does the Ziauddin GPA table apply to MBBS and BDS?", answer: "No. The Undergraduate Semester System Policy 2025 excludes MBBS and BDS. Check your own programme's examination rules." },
      { question: "What is the Dean's List GPA at Ziauddin University?", answer: "A semester GPA of 3.75 or higher on a full course load, with all courses taken for the first time and no F, W, I or X grades." },
    ],
  },

  // SAU Tandojam: Rules and Regulations Governing Graduate Program Under Semester System (2018-19 onwards).
  "hyderabad/sindh-agriculture-university": {
    h1: "SAU Tandojam GPA Calculator & CGPA Calculator (Sindh Agriculture University)",
    heroDescription:
      "Free SAU GPA calculator and CGPA calculator using the official marks table: 80 and above is A (4.00), 40 to 42 is D (1.00). Pass mark, repeat and CGPA rules below.",
    metaTitle: "SAU Tandojam GPA Calculator & CGPA Calculator",
    metaDescriptions: [
      "Free SAU Tandojam GPA and CGPA calculator with the official marks table: 80+ = A 4.00, 73-79 = A- 3.67, 40-42 = D 1.00. Pass mark, repeat and CGPA rules.",
      "Free SAU Tandojam GPA and CGPA calculator with the official marks table: 80+ = A 4.00, 73-79 = A- 3.67, 40-42 = D 1.00.",
      "Free SAU Tandojam GPA and CGPA calculator with the official marks table (80+ = 4.00, 40 = 1.00).",
      "Free SAU Tandojam GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "A-" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 2, grade: "B" },
      { creditHours: 1, grade: "C" },
    ],
    secondSemester: { gpa: 3.2, creditHours: 17 },
    sections: [
      {
        id: "sau-marks-table",
        heading: "SAU Tandojam marks and grade points",
        paragraphs: [
          "SAU's semester regulations grade each course on a 4.00 scale with 11 grades, from A (80 marks and above) to D (40 to 42). There is no A+. Below 40 is an F. GPA is the sum of quality points divided by the sum of credit hours, and CGPA is the total quality points of the programme divided by its total credit hours.",
        ],
        table: {
          caption: "SAU Tandojam marks, grades and grade points",
          head: ["Marks", "Grade", "Grade points"],
          rows: [["80 and above", "A", "4.00"], ["73 to 79", "A-", "3.67"], ["66 to 72", "B+", "3.33"], ["60 to 65", "B", "3.00"], ["56 to 59", "B-", "2.67"], ["53 to 55", "C+", "2.33"], ["50 to 52", "C", "2.00"], ["46 to 49", "C-", "1.67"], ["43 to 45", "D+", "1.33"], ["40 to 42", "D", "1.00"], ["Below 40", "F", "0.00"]],
        },
        source: { label: "SAU Rules and Regulations Governing Graduate Program Under Semester System (2018-19 onwards), checked December 2026", href: "https://sau.edu.pk/rules-and-regulations-governing-graduate-program-under-semester-system.php" },
      },
      {
        id: "sau-rules",
        heading: "SAU pass mark, repeat and promotion rules",
        paragraphs: [
          "The pass mark is 40 (grade D). A student who fails or gets a C or lower can repeat or improve the course in the next relevant session, and if the new grade is lower the previous grade is counted. Once you have passed and obtained the degree you cannot improve a course. You need a minimum CGPA of 2.00 with all courses passed to graduate.",
          "Promotion needs a GPA of at least 1.75 in two consecutive semesters. Marks are split into attendance 10%, assignments 10%, mid-semester test 20% and the final exam 60%, and you need 75% average attendance to sit the final. An 8-semester programme runs 136 to 140 credit hours.",
        ],
        links: [{ label: "Check what GPA you need", href: "/target-gpa-calculator" }],
        source: { label: "SAU Rules and Regulations Governing Graduate Program Under Semester System, checked December 2026. The page covers graduate degree regulations; check your programme's prospectus for medals.", href: "https://sau.edu.pk/rules-and-regulations-governing-graduate-program-under-semester-system.php" },
      },
    ],
    extraFaq: [
      { question: "What is the pass mark at SAU Tandojam?", answer: "40 marks, which is a D worth 1.00. Below 40 is an F." },
      { question: "What is the minimum CGPA to graduate from SAU Tandojam?", answer: "2.00 with all programme courses passed." },
      { question: "How many grade points is 80 marks at SAU Tandojam?", answer: "80 and above is an A, worth 4.00 grade points. 73 to 79 is A- (3.67) and 66 to 72 is B+ (3.33)." },
      { question: "Can you improve a grade at SAU Tandojam?", answer: "Yes, if you failed or got a C or lower, in the next relevant session. If the new grade is lower, the previous grade is counted." },
    ],
  },

  // IBA Karachi: Grading Plan (effective Spring 2010), Examination Dept pages and Academic Policy Manual 2014-15.
  "karachi/iba-karachi": {
    h1: "IBA Karachi GPA Calculator & CGPA Calculator",
    heroDescription:
      "Free IBA Karachi GPA calculator and CGPA calculator using IBA's marks table: 93 to 100 is A (4.00), 60 to 63 is C- (1.67). Minimum CGPA, Dean's List and repeat rules below.",
    metaTitle: "IBA Karachi GPA Calculator & CGPA Calculator (Marks Table)",
    metaDescriptions: [
      "Free IBA Karachi GPA and CGPA calculator with the IBA grading plan: 93+ = A 4.00, 87-92 = A- 3.67, below 60 = F. Minimum CGPA 2.20, Dean's List 3.5.",
      "Free IBA Karachi GPA and CGPA calculator with the IBA marks table (93+ = 4.00, 87-92 = 3.67).",
      "Free IBA Karachi GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "A-" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 3, grade: "B" },
      { creditHours: 3, grade: "B-" },
    ],
    secondSemester: { gpa: 3.3, creditHours: 18 },
    sections: [
      {
        id: "iba-grading-plan",
        heading: "IBA Karachi grading plan: marks to grade points",
        paragraphs: [
          "IBA's grading plan, in effect since Spring 2010, gives a marks range for each grade: A is 93 to 100 (4.00) and C- is 60 to 63 (1.67). Anything from 0 to 59 is an F, so the lowest passing grade is C- at 60. CGPA is the sum of credit hours times grade points divided by the sum of credit hours. F grades are counted, while W (withdrawn) and Incomplete are not.",
        ],
        table: {
          caption: "IBA Karachi marks, grades and grade points",
          head: ["Marks", "Grade", "Grade points"],
          rows: [["93 to 100", "A", "4.00"], ["87 to 92", "A-", "3.67"], ["82 to 86", "B+", "3.33"], ["77 to 81", "B", "3.00"], ["72 to 76", "B-", "2.67"], ["68 to 71", "C+", "2.33"], ["64 to 67", "C", "2.00"], ["60 to 63", "C-", "1.67"], ["0 to 59", "F", "0.00"]],
        },
        source: { label: "IBA Karachi Grading Plan (effective Spring 2010), iba.edu.pk, checked December 2026", href: "https://iba.edu.pk/gradingplan.php" },
      },
      {
        id: "iba-cgpa-rules",
        heading: "IBA minimum CGPA, Dean's List and repeat rules",
        paragraphs: [
          "IBA's Examination Department states that a student must maintain a cumulative CGPA of at least 2.20. Under the Academic Policy Manual 2014-15, a CGPA from 2.0 to 2.2 brings a warning or probation letter, and a CGPA below 2.0 can lead to dismissal. These details are from the older manual, so confirm the current standing rules with IBA.",
          "The Dean's List needs a CGPA of 3.5 or higher with at least four courses of three or more credit hours, no failures and no disciplinary action. Medals go to the highest CGPA of 3.5 or more with no failures, from a batch of at least 20 students.",
          "If you repeat a course, the better of the two grades counts and the grades are not averaged. A repeat disqualifies you from the Dean's List and gold medal nominations, and repeats carry an extra course fee.",
        ],
        links: [{ label: "Check what GPA you need", href: "/target-gpa-calculator" }],
        source: { label: "IBA Examination Department pages (Minimum GPA Requirements, Dean's List) and IBA Academic Policy Manual 2014-15 v0006, checked December 2026", href: "https://examination.iba.edu.pk/MinimumGPARequirements.php" },
      },
    ],
    extraFaq: [
      { question: "What is the IBA Karachi grading scale?", answer: "A is 93 to 100 (4.00), A- 87 to 92 (3.67), B+ 82 to 86 (3.33), B 77 to 81 (3.00), B- 72 to 76 (2.67), C+ 68 to 71 (2.33), C 64 to 67 (2.00), C- 60 to 63 (1.67) and F is below 60." },
      { question: "What is the minimum CGPA at IBA Karachi?", answer: "IBA requires a cumulative CGPA of at least 2.20." },
      { question: "What CGPA is needed for the IBA Dean's List?", answer: "3.5 or higher, with at least four courses of three or more credit hours, no failures and no disciplinary action." },
      { question: "Can you repeat a course at IBA to improve your CGPA?", answer: "Yes. The better grade counts and the two attempts are not averaged. A repeat makes you ineligible for the Dean's List and gold medal." },
    ],
  },

  // SSUET: Student Handbook 2022-2023 (grade table for batches 2020S onwards) and Semester Rules (from 2018).
  "karachi/ssuet-karachi": {
    h1: "SSUET GPA Calculator & CGPA Calculator (Sir Syed University Karachi)",
    heroDescription:
      "Free SSUET GPA calculator and CGPA calculator using the official marks table: 86 to 100 is A (4.00), 50 to 53 is D (1.00). Pass mark and probation rules below.",
    metaTitle: "SSUET GPA Calculator & CGPA Calculator (Marks Table)",
    metaDescriptions: [
      "Free SSUET GPA and CGPA calculator with the official marks table: 86-100 = A 4.00, 80-85 = A- 3.66, 50-53 = D 1.00. Pass mark, probation and gold medal rules.",
      "Free SSUET GPA and CGPA calculator with the official marks table: 86-100 = A 4.00, 80-85 = A- 3.66, 50-53 = D 1.00.",
      "Free SSUET GPA and CGPA calculator with the official marks table (86+ = 4.00, 50 = 1.00).",
      "Free SSUET GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "A-" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 3, grade: "B" },
      { creditHours: 1, grade: "A" },
    ],
    secondSemester: { gpa: 3.3, creditHours: 16 },
    sections: [
      {
        id: "ssuet-marks-table",
        heading: "SSUET marks, grades and grade points",
        paragraphs: [
          "The SSUET Student Handbook gives a marks range for each grade for batches from 2020S onwards. 86 to 100 is an A (4.00), and 50 to 53 is a D (1.00). Below 50 is an F. GPA is the sum of credit hours times grade points divided by the semester's credit hours, and CGPA is the same across all courses taken. Fractions of marks are rounded up, so 60.3 counts as 61.",
        ],
        table: {
          caption: "SSUET marks, grades and grade points",
          head: ["Marks", "Grade", "Grade points"],
          rows: [["86 to 100", "A", "4.00"], ["80 to 85", "A-", "3.66"], ["75 to 79", "B+", "3.33"], ["70 to 74", "B", "3.00"], ["67 to 69", "B-", "2.66"], ["63 to 66", "C+", "2.33"], ["60 to 62", "C", "2.00"], ["57 to 59", "C-", "1.66"], ["54 to 56", "D+", "1.30"], ["50 to 53", "D", "1.00"], ["Below 50", "F", "0"]],
        },
        source: { label: "SSUET Student Handbook 2022-2023, grading system (page 29), checked December 2026", href: "https://www.ssuet.edu.pk/wp-content/uploads/Student-Hand-Book.pdf" },
      },
      {
        id: "ssuet-rules",
        heading: "SSUET pass mark, probation and gold medal rules",
        paragraphs: [
          "The pass mark is 50% in aggregate, and labs must be passed separately. B.Arch needs 60%. A failed course must be repeated in full, and improvement is allowed only for grades of C and below when your semester GPA is under 2.5, up to 2 courses per semester.",
          "A CGPA below 2.0 puts you on first probation and then second probation under the 2018 semester rules. You need a CGPA of at least 2.0 at the end of the 8th semester to graduate, within a maximum of 7 years. Gold medals and merit positions need a first-attempt pass in every exam with no improvement attempts and no disciplinary action, and the medallist's CGPA must be at least 3.5.",
        ],
        links: [{ label: "Check what GPA you need", href: "/target-gpa-calculator" }],
        source: { label: "SSUET Semester Rules (applicable from Academic Year 2018) and Student Handbook 2022-2023, checked December 2026", href: "https://www.ssuet.edu.pk/wp-content/uploads/semester-rules.pdf" },
      },
    ],
    extraFaq: [
      { question: "What is the SSUET grading system?", answer: "A is 86 to 100 (4.00), A- 80 to 85 (3.66), B+ 75 to 79 (3.33), B 70 to 74 (3.00), B- 67 to 69 (2.66), C+ 63 to 66 (2.33), C 60 to 62 (2.00), C- 57 to 59 (1.66), D+ 54 to 56 (1.30), D 50 to 53 (1.00) and F below 50." },
      { question: "What is the pass mark at SSUET?", answer: "50% in aggregate, with labs passed separately. B.Arch needs 60%." },
      { question: "What CGPA do you need to graduate from SSUET?", answer: "At least 2.0 at the end of the 8th semester (10th for B.Arch), with all required courses passed." },
      { question: "What CGPA is needed for the SSUET gold medal?", answer: "At least 3.5, with every exam passed at the first attempt and no improvement attempts." },
    ],
  },

  // NUML: Rules, Regulations & Guidelines for Examinations, Version 7.0 (Academic Council 2026, effective August 2026).
  "islamabad/numl-islamabad": {
    h1: "NUML GPA Calculator & CGPA Calculator (National University of Modern Languages)",
    heroDescription:
      "Free NUML GPA calculator and CGPA calculator using the official marks table: A+ is 90 and above, A is 80 to 89 and both are 4.00. There are no minus grades at NUML.",
    metaTitle: "NUML GPA Calculator & CGPA Calculator (Marks Table)",
    metaDescriptions: [
      "Free NUML GPA and CGPA calculator with the official marks table: A+ 90+ and A 80-89 are 4.00, no minus grades. Pass mark 50, minimum CGPA 2.00, gold medal rules.",
      "Free NUML GPA and CGPA calculator with the official marks table: A+ 90+ and A 80-89 are 4.00, no minus grades.",
      "Free NUML GPA and CGPA calculator with the official marks table (A+ 90+, A 80-89 = 4.00).",
      "Free NUML GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A+" },
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 3, grade: "B" },
      { creditHours: 2, grade: "C+" },
    ],
    secondSemester: { gpa: 3.2, creditHours: 17 },
    sections: [
      {
        id: "numl-marks-table",
        heading: "NUML marks and grade points",
        paragraphs: [
          "NUML's examination rules give marks bands for undergraduate grades and no minus grades exist. A+ (90 and above) and A (80 to 89.99) are both worth 4.00. The lower grades are bands: B+ is 3.50 to 3.99, B is 3.00 to 3.49, C+ is 2.50 to 2.99, C is 2.00 to 2.49, D+ is 1.50 to 1.99 and D is 1.00 to 1.49, depending on your marks inside the band. Below 50 is an F.",
          "The calculator above uses the lowest value of each band (B+ 3.50, B 3.00, C+ 2.50, C 2.00, D+ 1.50, D 1.00), so a mark higher inside the band gives slightly more on your result card. SGPA is the sum of credit hours times grade points divided by the semester's credit hours, and CGPA is the same across all semesters.",
        ],
        table: {
          caption: "NUML undergraduate marks and grade points",
          head: ["Marks", "Grade", "Grade points"],
          rows: [["90 and above", "A+", "4.00"], ["80 to 89.99", "A", "4.00"], ["75 to 79.99", "B+", "3.50 to 3.99"], ["70 to 74.99", "B", "3.00 to 3.49"], ["65 to 69.99", "C+", "2.50 to 2.99"], ["60 to 64.99", "C", "2.00 to 2.49"], ["55 to 59.99", "D+", "1.50 to 1.99"], ["50 to 54.99", "D", "1.00 to 1.49"], ["Below 50", "F", "0.00"]],
        },
        source: { label: "NUML Rules, Regulations & Guidelines for Examinations, Version 7.0 (29th Academic Council 2026), section 3.7, checked December 2026", href: "https://numl.edu.pk/offices/policies/1792739039EXAM%20RULES%20&%20REGULATIONS%20(%202026,%20VERSION%207).pdf" },
      },
      {
        id: "numl-rules",
        heading: "NUML pass mark, probation and gold medal rules",
        paragraphs: [
          "The pass mark is 50 in aggregate, and at least 25% of the end-term marks is needed for the aggregate to count. You need 75% attendance to sit the final, and a missed final means the course is not passed. An F must be repeated, a D or D+ can be improved, and the better grade is used for the CGPA. You can improve up to 6 courses in a 4-year BS.",
          "First probation applies when your semester CGPA is from 1.50 to below 2.00, and second probation if it happens again in the next semester. You need a CGPA of 2.00 to graduate. A normal load is 15 to 18 credit hours, up to 21 with approval.",
          "The gold medal goes to the top CGPA in a discipline or batch, with a minimum CGPA of 3.50 for a batch of 10 or more, 3.75 for 5 to 9 students and 4.00 for 1 to 4 students. An F, an improved course or a written discipline warning disqualifies a student.",
        ],
        links: [{ label: "Check what GPA you need", href: "/target-gpa-calculator" }],
        source: { label: "NUML Rules, Regulations & Guidelines for Examinations, Version 7.0, chapter 3 (undergraduate), checked December 2026. Students admitted earlier may follow an older version.", href: "https://numl.edu.pk/offices/policies/1792739039EXAM%20RULES%20&%20REGULATIONS%20(%202026,%20VERSION%207).pdf" },
      },
    ],
    extraFaq: [
      { question: "What is the NUML grading system?", answer: "A+ is 90 and above and A is 80 to 89.99, both 4.00. B+ is 75 to 79.99, B 70 to 74.99, C+ 65 to 69.99, C 60 to 64.99, D+ 55 to 59.99 and D 50 to 54.99. Below 50 is an F. NUML has no minus grades." },
      { question: "What is the minimum CGPA to graduate from NUML?", answer: "2.00 out of 4.00 for undergraduate programmes. MS and MPhil need 2.50." },
      { question: "What is the pass mark at NUML?", answer: "50 in aggregate, with at least 25% of the end-term marks." },
      { question: "What CGPA is needed for the NUML gold medal?", answer: "At least 3.50 for a batch of 10 or more, 3.75 for 5 to 9 students and 4.00 for 1 to 4, with no F, no improved course and no written discipline warning." },
    ],
  },

  // QAU: Regulations Relating to BS Programmes (QAU Calendar 2012, approved 25 June 2011).
  "islamabad/quaid-i-azam-university": {
    h1: "QAU GPA Calculator & CGPA Calculator (Quaid-i-Azam University)",
    heroDescription:
      "Free QAU GPA calculator and CGPA calculator using the BS marks table: 80 and above is A (4.00), 50 to 54 is D (1.00). Probation, repeat and Honor Board rules below.",
    metaTitle: "QAU GPA Calculator & CGPA Calculator (BS Marks Table)",
    metaDescriptions: [
      "Free QAU GPA and CGPA calculator with the BS marks table: 80+ = A 4.00, 76-79 = A- 3.8, 50-54 = D 1.0. Probation, repeat and Honor Board 3.8 rules.",
      "Free QAU GPA and CGPA calculator with the BS marks table (80+ = 4.00, 50 = 1.0).",
      "Free QAU GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "A-" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 3, grade: "B" },
      { creditHours: 1, grade: "C" },
    ],
    secondSemester: { gpa: 3.3, creditHours: 16 },
    sections: [
      {
        id: "qau-marks-table",
        heading: "QAU BS marks and grade points",
        paragraphs: [
          "QAU's regulations for BS programmes give a marks range and grade point for each grade: 80 and above is an A (4.00) and 50 to 54 is a D (1.00). Below 50 is an F. Fractions of marks are rounded to the nearest whole number. GPA is the sum of credit hours times grade points divided by the credit hours registered in the semester. The regulations are from the 2012 QAU Calendar, so check for later revisions with your department.",
        ],
        table: {
          caption: "QAU BS marks, grades and grade points",
          head: ["Marks", "Grade", "Grade points"],
          rows: [["80 and above", "A", "4.00"], ["76 to 79", "A-", "3.80"], ["72 to 75", "B+", "3.50"], ["68 to 71", "B", "3.00"], ["64 to 67", "B-", "2.80"], ["60 to 63", "C+", "2.50"], ["55 to 59", "C", "2.00"], ["50 to 54", "D", "1.00"], ["Below 50", "F", "0"]],
        },
        source: { label: "Quaid-i-Azam University Calendar 2012, Regulations Relating to BS Programmes (Syndicate, 25 June 2011), checked December 2026", href: "https://cs.qau.edu.pk/doc/Rules-BS.pdf" },
      },
      {
        id: "qau-rules",
        heading: "QAU probation, repeat and Honor Board rules",
        paragraphs: [
          "A CGPA below 1.0 at the end of a semester means you are dropped (the first semester uses GPA). A CGPA from 1.0 to below 2.0 puts you on probation with three chances, and failing to reach 2.0 a fourth time ends your enrolment. You must finish within 12 semesters or 6 years, and a regular semester carries 15 to 18 credit hours.",
          "You can repeat a course graded D or C (under 60%) to improve your CGPA, up to 4 courses in the whole programme, in summer sessions of at most 2 courses. You can take a course at most 3 times, and a failed compulsory course must be repeated. The Honor Board lists students with a CGPA of 3.8 or better.",
        ],
        links: [{ label: "Check what GPA you need", href: "/target-gpa-calculator" }],
        source: { label: "Quaid-i-Azam University Calendar 2012, Regulations Relating to BS Programmes, sections 2, 5, 7 and 8, checked December 2026", href: "https://cs.qau.edu.pk/doc/Rules-BS.pdf" },
      },
    ],
    extraFaq: [
      { question: "What is the QAU grading system?", answer: "For BS programmes, 80 and above is A (4.00), 76 to 79 A- (3.80), 72 to 75 B+ (3.50), 68 to 71 B (3.00), 64 to 67 B- (2.80), 60 to 63 C+ (2.50), 55 to 59 C (2.00), 50 to 54 D (1.00) and below 50 is F." },
      { question: "What happens if your CGPA is below 2.0 at QAU?", answer: "A CGPA from 1.0 to below 2.0 puts you on probation with three chances to reach 2.0. Below 1.0 you are dropped." },
      { question: "What CGPA is needed for the QAU Honor Board?", answer: "3.8 or better, and you stay on the Honor Board while your CGPA stays at 3.8 or above." },
      { question: "Can you repeat courses at QAU to improve your CGPA?", answer: "Yes, for grades D or C, up to 4 courses in the programme, in summer sessions with at most 2 courses per summer." },
    ],
  },

  // Air University: Academic Regulations 2025 (relative grading; fixed bands only for classes under 15 students).
  "islamabad/air-university": {
    h1: "Air University GPA Calculator & CGPA Calculator (Islamabad)",
    heroDescription:
      "Free Air University GPA calculator and CGPA calculator. Air University grades on a curve, so pick your letter grade, then check the warning, repeat and honours rules below.",
    metaTitle: "Air University GPA Calculator & CGPA Calculator",
    metaDescriptions: [
      "Free Air University GPA and CGPA calculator: A 4.00, A- 3.67, B+ 3.33. Relative grading, warning below 2.0 CGPA, repeat rules and gold medal criteria.",
      "Free Air University GPA and CGPA calculator: A = 4.00, A- = 3.67, D = 1.00.",
      "Free Air University GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 3, grade: "B" },
      { creditHours: 2, grade: "A-" },
      { creditHours: 1, grade: "C" },
    ],
    secondSemester: { gpa: 3.3, creditHours: 16 },
    sections: [
      {
        id: "au-grading",
        heading: "How Air University grades are decided",
        paragraphs: [
          "Air University uses relative (curve) grading for undergraduate courses, so there is no fixed marks-to-letter scale for a normal class. Your grade depends on where your marks fall in the class distribution. Fixed marks bands apply only to classes with fewer than 15 students and to summer courses: 85 to 100 is A, 80 to 84.99 A-, 75 to 79.99 B+, 70 to 74.99 B, 65 to 69.99 B-, 55 to 64.99 C+, 50 to 54.99 C, 45 to 49.99 C-, 40 to 44.99 D and below 40 F.",
          "GPA is the sum of grade point times credit hours divided by the semester's credit hours, and CGPA covers all courses across the degree. Because grades are curved, the calculator takes your letter grade, not your marks.",
        ],
        table: {
          caption: "Air University undergraduate grade points",
          head: ["Grade", "Grade points"],
          rows: [["A", "4.00"], ["A-", "3.67"], ["B+", "3.33"], ["B", "3.00"], ["B-", "2.67"], ["C+", "2.33"], ["C", "2.00"], ["C-", "1.67"], ["D", "1.00"], ["F", "0.00"]],
        },
        source: { label: "Air University Academic Regulations 2025 (Table B2 and Table B1-2), checked December 2026", href: "https://webdata.au.edu.pk/Pages/Academics/assets/forms/AU_Regulation_2025_21_November.pdf" },
      },
      {
        id: "au-standings",
        heading: "Air University CGPA standings, warnings and repeat rules",
        paragraphs: [
          "Academic standing is set by CGPA: 3.75 to 4.00 is High Honors, 3.50 to under 3.75 Honors, 3.00 to under 3.50 Good, 2.50 to under 3.00 Fair and 2.00 to under 2.50 Satisfactory. A CGPA from 1.80 to under 2.00 is a Warning, 1.50 to under 1.80 a Serious Warning and below 1.50 means dismissal. In the first year the bands are lower. Three consecutive warnings or 21 or more credit hours of F grades also mean dismissal, and summer results never cause a warning or dismissal.",
          "You must repeat F courses and can repeat courses graded below B- to improve. All attempts show on the transcript but only the highest grade counts in the CGPA, and summer repeats are capped at B+. The gold medal goes to the highest CGPA of 3.50 or more with the degree completed in 4 years, no D or lower, and no I or W grades.",
        ],
        links: [{ label: "Check what GPA you need", href: "/target-gpa-calculator" }],
        source: { label: "Air University Academic Regulations 2025, chapter IV (Table C1), chapter XI and paragraphs 47 to 49, checked December 2026", href: "https://webdata.au.edu.pk/Pages/Academics/assets/forms/AU_Regulation_2025_21_November.pdf" },
      },
    ],
    extraFaq: [
      { question: "Does Air University grade on a curve?", answer: "Yes. Undergraduate grading is relative, with fixed marks bands only for classes under 15 students and for summer courses." },
      { question: "What CGPA gives a warning at Air University?", answer: "A CGPA from 1.80 to under 2.00 is a Warning, 1.50 to under 1.80 a Serious Warning, and below 1.50 means dismissal. First-year bands are lower." },
      { question: "If you repeat a course at Air University, which grade counts?", answer: "Only the highest grade counts in the CGPA, and all attempts appear on the transcript. You can repeat courses graded below B-." },
      { question: "What CGPA is needed for the Air University gold medal?", answer: "At least 3.50 and the highest in the batch, with the degree finished in 4 years, no D or lower and no I or W grades." },
    ],
  },

  // Habib University: Course Catalog 2023-24, chapter 2 (Academic Policies), and the Policies & Regulations page.
  "karachi/habib-university": {
    h1: "Habib University GPA Calculator & CGPA Calculator",
    heroDescription:
      "Free Habib University GPA calculator and CGPA calculator: A+ and A are 4.00, C- is 1.67, and there are no D grades. You need a CGPA of 2.33 to graduate.",
    metaTitle: "Habib University GPA Calculator & CGPA Calculator",
    metaDescriptions: [
      "Free Habib University GPA and CGPA calculator: A+/A = 4.00, B+ 3.33, C- 1.67, no D grades. Minimum CGPA 2.33 to graduate, retake rules and probation levels.",
      "Free Habib University GPA and CGPA calculator: A+/A = 4.00, B+ 3.33, C- 1.67, no D grades. Minimum CGPA 2.33 to graduate, retake rules and.",
      "Free Habib University GPA and CGPA calculator: A = 4.00, C- = 1.67, no D grades, graduate at 2.33.",
      "Free Habib University GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "A-" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 3, grade: "B" },
      { creditHours: 3, grade: "B-" },
    ],
    secondSemester: { gpa: 3.3, creditHours: 15 },
    sections: [
      {
        id: "habib-grades",
        heading: "Habib University grading scale",
        paragraphs: [
          "Habib's course catalog lists letter grades only, without marks ranges. A+ and A are both 4.00, and the lowest passing grade is C- (1.67). There are no D grades, and F is 0.00. GPA divides total quality points (credit hours times grade points) by total attempted credits, and AU, W, I, CR, NCR and P grades are left out.",
          "In your first semester all courses are graded CR or NCR, so they do not count in your CGPA, although the credits count towards graduation. Some majors, such as CS foundation and kernel courses, ask for at least a C+.",
        ],
        table: {
          caption: "Habib University grade points",
          head: ["Grade", "Grade points"],
          rows: [["A+", "4.00"], ["A", "4.00"], ["A-", "3.67"], ["B+", "3.33"], ["B", "3.00"], ["B-", "2.67"], ["C+", "2.33"], ["C", "2.00"], ["C-", "1.67"], ["F", "0.00"]],
        },
        source: { label: "Habib University Course Catalog 2023-24, section 2.15, checked December 2026", href: "https://habib.edu.pk/wp-content/uploads/2024/03/HU-Course-Catalog-2023-24.pdf" },
      },
      {
        id: "habib-standing",
        heading: "Habib minimum CGPA, retakes and academic standing",
        paragraphs: [
          "You need a cumulative GPA of at least 2.33 to graduate, and good standing also requires 2.33 and at least 12 credits. Academic Alert applies at a CGPA of 2.33 to 2.67, and Academic Warning below 2.33. If you are not back in good standing after the warning semester you go on First Probation, then Final Probation (12 to 14 credits only), and dismissal follows if you do not recover.",
          "You can take a course at most three times in total (two retakes), and only the best grade counts towards your GPA. A retake is allowed for F, W, W-A, W-F or NCR, or to improve a grade. A normal load is 12 to 20 credits, and overload needs a petition and a CGPA of at least 3.0.",
        ],
        links: [{ label: "Check what GPA you need", href: "/target-gpa-calculator" }],
        source: { label: "Habib University Course Catalog 2023-24, sections 2.11, 2.16, 2.19 and 2.20, checked December 2026. The catalog says it is not a binding contract.", href: "https://habib.edu.pk/academics/academic-policies-and-regulations/" },
      },
    ],
    extraFaq: [
      { question: "What is the grading scale at Habib University?", answer: "A+ and A are 4.00, A- 3.67, B+ 3.33, B 3.00, B- 2.67, C+ 2.33, C 2.00, C- 1.67 and F 0.00. There are no D grades." },
      { question: "What CGPA do you need to graduate from Habib University?", answer: "At least 2.33, which is a C+." },
      { question: "Do first-semester grades count at Habib University?", answer: "No. First-semester courses are graded CR or NCR and do not count in the CGPA, but the credits count towards graduation." },
      { question: "How many times can you retake a course at Habib University?", answer: "Twice, for three attempts in total. Only the best grade counts towards your GPA." },
    ],
  },

  // University of Peshawar Semester Regulations 2010 (archived UoP College of Home Economics copy); per-mark scale.
  "peshawar/university-of-peshawar": {
    h1: "University of Peshawar GPA Calculator & CGPA Calculator (UoP)",
    heroDescription:
      "Free University of Peshawar GPA calculator and CGPA calculator using UoP's own per-mark scale: 85+ is 4.0, 80 is 3.5, 70 is 2.8, 60 is 2.0 and 50 is 1.0.",
    metaTitle: "University of Peshawar GPA Calculator & CGPA Calculator",
    metaDescriptions: [
      "Free University of Peshawar GPA and CGPA calculator using UoP's per-mark scale: 85+ = 4.0, 80 = 3.5, 70 = 2.8, 60 = 2.0, 50 = 1.0. Probation, repeat and improvement rules.",
      "Free University of Peshawar GPA and CGPA calculator using UoP's per-mark scale: 85+ = 4.0, 80 = 3.5, 70 = 2.8, 60 = 2.0, 50 = 1.0.",
      "Free University of Peshawar GPA and CGPA calculator with UoP's per-mark scale (85+ = 4.0, 50 = 1.0).",
      "Free University of Peshawar GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "B" },
      { creditHours: 3, grade: "B" },
      { creditHours: 3, grade: "C" },
      { creditHours: 2, grade: "A" },
    ],
    secondSemester: { gpa: 2.9, creditHours: 17 },
    sections: [
      {
        id: "uop-scale",
        heading: "University of Peshawar grading scale: marks to GPA",
        paragraphs: [
          "UoP's semester regulations convert each mark straight to a grade point on a 1 to 4 scale, so your grade point depends on the exact mark, not only the letter. 85 and above is 4.0, 84 is 3.9, 80 is 3.5, 75 is 3.2, 72 is 3.0, 70 is 2.8, 65 is 2.4, 60 is 2.0, 55 is 1.5 and 50 is 1.0. Below 50 is an F. A fraction of a mark counts as a whole mark, so 49.5 or more is treated as 50.",
          "The letter bands are A (85 and above), B (72 to 84), C (60 to 71), D (50 to 59) and F (49 and below). The calculator above uses the lowest point of each band (A 4.0, B 3.0, C 2.0, D 1.0), so for an exact result type the grade point from the table below. GPA is the sum of grade points times credit hours divided by total credit hours, rounded to two decimals, and a 3-credit course at 65% gives 2.4 x 3 = 7.2.",
        ],
        table: {
          caption: "University of Peshawar marks and grade points",
          head: ["Marks", "Grade point"],
          rows: [["85 and above", "4.0"], ["80", "3.5"], ["75", "3.2"], ["72", "3.0"], ["70", "2.8"], ["65", "2.4"], ["60", "2.0"], ["55", "1.5"], ["50", "1.0"], ["49 and below", "0 (F)"]],
        },
        source: { label: "University of Peshawar Semester Regulations 2010, section 28 (archived copy of the College of Home Economics examination rules page), checked December 2026", href: "https://web.archive.org/web/2024/http://che.uop.edu.pk/examination-rules.php" },
      },
      {
        id: "uop-rules",
        heading: "University of Peshawar probation, repeat and improvement rules",
        paragraphs: [
          "A CGPA below 2.0 means conditional promotion and first probation, then Last Probation, and a student who is still below the minimum is dropped. You need a CGPA of 2.0 to graduate with a BA or BS (2.5 for MA, MSc, MS and MPhil). You can repeat at most 6 failed courses and the new grade replaces the old one in your CGPA.",
          "You can improve a B or C grade in up to 4 courses, within 2 semesters of your final result, and if the new grade is lower the previous grade stays. A BS carries 15 to 18 credit hours a semester and 130 to 140 in total. These are the 2010 regulations and a later amendment may exist, so confirm with your department. No official gold medal criteria were found.",
        ],
        links: [{ label: "Check what GPA you need", href: "/target-gpa-calculator" }],
        source: { label: "University of Peshawar Semester Regulations 2010, sections 14, 17, 19 and 29, checked December 2026", href: "https://web.archive.org/web/2024/http://che.uop.edu.pk/examination-rules.php" },
      },
    ],
    extraFaq: [
      { question: "What is the grading system at the University of Peshawar?", answer: "UoP converts each mark to a grade point: 85 and above is 4.0, 80 is 3.5, 75 is 3.2, 72 is 3.0, 70 is 2.8, 65 is 2.4, 60 is 2.0, 55 is 1.5, 50 is 1.0 and below 50 is F." },
      { question: "What is the minimum CGPA to graduate from the University of Peshawar?", answer: "2.0 for a BA or BS under the 2010 semester regulations, and 2.5 for master's programmes." },
      { question: "How many courses can you repeat at the University of Peshawar?", answer: "Up to 6 failed courses, and the new grade replaces the old one. B or C grades can be improved in up to 4 courses." },
      { question: "What GPA is 70 percent at the University of Peshawar?", answer: "70% is 2.8 grade points. 80% is 3.5 and 60% is 2.0." },
    ],
  },

  // UET Peshawar Undergraduate Prospectus 2026-27; relative grading.
  "peshawar/uet-peshawar": {
    h1: "UET Peshawar GPA Calculator & CGPA Calculator",
    heroDescription:
      "Free UET Peshawar GPA calculator and CGPA calculator. UET Peshawar grades relatively, so pick your letter grade, then check the warning, improvement and gold medal rules below.",
    metaTitle: "UET Peshawar GPA Calculator & CGPA Calculator",
    metaDescriptions: [
      "Free UET Peshawar GPA and CGPA calculator: A 4.00, A- 3.67, B+ 3.33, D 1.00. Relative grading, improvement rules and the 3.67 gold medal CGPA.",
      "Free UET Peshawar GPA and CGPA calculator: A = 4.00, D = 1.00, relative grading.",
      "Free UET Peshawar GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 3, grade: "B" },
      { creditHours: 3, grade: "A-" },
      { creditHours: 1, grade: "A" },
    ],
    secondSemester: { gpa: 3.2, creditHours: 17 },
    sections: [
      {
        id: "uetp-grading",
        heading: "How UET Peshawar grades work",
        paragraphs: [
          "UET Peshawar uses relative grading for most courses, so there is no fixed mark for an A. Your marks are normalized against the average marks of the top 10% of the class (the 2026-27 prospectus), and the 50 to 100 range is split into ten five-mark grades from D up to A, with F below 50. Design Studio courses in Architecture use absolute marks. The exact boundary marks are not printed, so type your letter grade into the calculator.",
          "GPA is the sum of quality points divided by the semester's credit hours, and CGPA is the same over all courses to date, both rounded to two decimals. The lowest acceptable grade is D (1.00), and the theory marks split is 25% sessional, 25% midterm and 50% final.",
        ],
        table: {
          caption: "UET Peshawar grade points",
          head: ["Grade", "Grade points"],
          rows: [["A", "4.00"], ["A-", "3.67"], ["B+", "3.33"], ["B", "3.00"], ["B-", "2.67"], ["C+", "2.33"], ["C", "2.00"], ["C-", "1.67"], ["D+", "1.33"], ["D", "1.00"], ["F", "0.00"]],
        },
        source: { label: "UET Peshawar Undergraduate Prospectus 2026-27, Examination Rules (rule 10.2.2 and Table 01), checked December 2026", href: "https://www.uetpeshawar.edu.pk/wp-content/uploads/2026/08/UG-Prospectus-2026-27-17-08-2026.pdf" },
      },
      {
        id: "uetp-rules",
        heading: "UET Peshawar warning, improvement and gold medal rules",
        paragraphs: [
          "An SGPA of 2.0 or less in a semester brings a written warning. If your SGPA is 2.00 or less for three consecutive regular semesters and your CGPA is below 2.00, you must re-register courses until your CGPA reaches the graduation minimum. A CGPA below 1.5 after two semesters blocks registration for semester 3, and three or more outstanding F grades from semesters 1 and 2 block semester 5.",
          "You must re-register an F or W course, and the best grade counts in your CGPA while every attempt stays on the transcript. You can improve a grade of C or below only while your CGPA is under 2.00, within a year of the result. Graduation needs a CGPA of 2.0, all courses passed and an internship. The gold medal needs a CGPA of 3.67, first-attempt passes, 8 consecutive semesters and first position in your discipline.",
        ],
        links: [{ label: "Check what GPA you need", href: "/target-gpa-calculator" }],
        source: { label: "UET Peshawar Undergraduate Prospectus 2026-27, rules 7.3, 11 and gold medals, checked December 2026. The 2018-19 handbook used the class highest mark as the reference instead.", href: "https://www.uetpeshawar.edu.pk/wp-content/uploads/2026/08/UG-Prospectus-2026-27-17-08-2026.pdf" },
      },
    ],
    extraFaq: [
      { question: "What is the grading system at UET Peshawar?", answer: "It is relative: marks are normalized against the top 10% average, then split into five-mark bands from D to A, with F below 50. Grade points run from A 4.00 down to D 1.00." },
      { question: "What is the minimum CGPA to graduate from UET Peshawar?", answer: "2.00, plus passing every course and completing the internship." },
      { question: "Can you improve a grade at UET Peshawar?", answer: "Yes, for C or below, but only while your CGPA is under 2.00 and within a year of the result. The best grade counts." },
      { question: "What CGPA is needed for the UET Peshawar gold medal?", answer: "At least 3.67, with first-attempt passes in all exams, completion in 8 semesters and the top position in your discipline." },
    ],
  },

  // IUB Semester System Rules 2019 (affiliated colleges and BS), per-mark scale.
  "bahawalpur/islamia-university-bahawalpur": {
    h1: "IUB GPA Calculator & CGPA Calculator (Islamia University Bahawalpur)",
    heroDescription:
      "Free IUB GPA calculator and CGPA calculator using IUB's BS marks table: 85 and above is 4.0, 70 is 3.0, 60 is 2.0 and 50 is 1.0. Minimum CGPA 2.00 and dropout rules below.",
    metaTitle: "IUB GPA Calculator & CGPA Calculator (Bahawalpur)",
    metaDescriptions: [
      "Free IUB Bahawalpur GPA and CGPA calculator with the BS marks table: 85+ = 4.0, 70 = 3.0, 60 = 2.0, 50 = 1.0. Minimum CGPA 2.00, dropout and improvement rules.",
      "Free IUB Bahawalpur GPA and CGPA calculator with the BS marks table: 85+ = 4.0, 70 = 3.0, 60 = 2.0, 50 = 1.0.",
      "Free IUB Bahawalpur GPA and CGPA calculator with the BS marks table (85+ = 4.0, 50 = 1.0).",
      "Free IUB GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 3, grade: "B" },
      { creditHours: 3, grade: "C" },
      { creditHours: 2, grade: "A" },
    ],
    secondSemester: { gpa: 2.9, creditHours: 17 },
    sections: [
      {
        id: "iub-scale",
        heading: "IUB BS marks, grades and grade points",
        paragraphs: [
          "IUB's Semester System Regulations (2019 intake onwards) give a ready reckoner that converts marks to grade points. 95 to 100 is A+ and 85 to 94 is A, both worth 4.0. 80 to 84 is B+ (3.7 to 3.9), 70 to 79 is B (3.0 to 3.6), 60 to 69 is C (2.0 to 2.9) and 50 to 59 is D (1.0 to 1.9). 49 and below is F. Inside C and D the point value rises by 0.1 per mark, so 65 gives 2.5 and 55 gives 1.5. Fractions of marks are rounded up.",
          "The calculator uses the lowest point of each band (B+ 3.7, B 3.0, C 2.0, D 1.0). SGPA is the sum of credit hours times grade points divided by the semester's credit hours, and CGPA is the same across all semesters. The regulations are titled for affiliated colleges and BA/BS programmes, and no separate on-campus BS regulation was found, so check your own department.",
        ],
        table: {
          caption: "IUB BS marks and grade points",
          head: ["Marks", "Grade", "Grade points"],
          rows: [["95 to 100", "A+", "4.0"], ["85 to 94", "A", "4.0"], ["80 to 84", "B+", "3.7 to 3.9"], ["70 to 79", "B", "3.0 to 3.6"], ["60 to 69", "C", "2.0 to 2.9"], ["50 to 59", "D", "1.0 to 1.9"], ["49 and below", "F", "0.0"]],
        },
        source: { label: "IUB Regulations for Bachelor's & Master's Academic Programs under Semester System 2019 (Grading Criteria / Ready Reckoner), checked December 2026", href: "https://iub.edu.pk/uploads/769/exam-notices-1/semester-system-rules-for-affiliated-college-for-intake-2019-and-onwards.pdf" },
      },
      {
        id: "iub-rules",
        heading: "IUB minimum CGPA, dropout and improvement rules",
        paragraphs: [
          "You need a CGPA of at least 2.00 with no F grade to graduate. A student whose SGPA is below 1.70 in semester 1, or whose CGPA is below 2.00 from semester 2 onwards, is a dropout, with one chance in the whole programme to be retained in the same semester with the next session.",
          "You can improve a course graded B, C or D, up to 6 courses (18 credit hours) in a BS and one per semester, with a written request to your head of department a week before the semester starts. Only the higher grade goes on the transcript. You need 80% attendance to sit the final, and theory marks are 10% sessional, 20% mid and 70% final. No medal rules were found.",
        ],
        links: [{ label: "Check what GPA you need", href: "/target-gpa-calculator" }],
        source: { label: "IUB Semester System Rules 2019 (pages 8 to 9) and Examinations Department Notice 14/P&S/Exams (21 June 2025), checked December 2026", href: "https://iub.edu.pk/semester-system-rules-for-affiliated-college-for-intake-2019-and-onwards" },
      },
    ],
    extraFaq: [
      { question: "What is the grading system at IUB?", answer: "95 to 100 is A+ and 85 to 94 is A (both 4.0), 80 to 84 is B+, 70 to 79 is B, 60 to 69 is C, 50 to 59 is D and below 50 is F. Points rise by 0.1 per mark inside C and D." },
      { question: "What is the minimum CGPA to graduate from IUB?", answer: "2.00 with no F grade." },
      { question: "When is a student dropped out at IUB?", answer: "When SGPA is below 1.70 in semester 1, or CGPA is below 2.00 in semester 2 or later. One retention chance is allowed in the whole programme." },
      { question: "Can you improve a grade at IUB?", answer: "Yes, for grades B, C or D, up to 6 courses in a BS and one per semester. The higher grade counts." },
    ],
  },

  // Riphah Student Handbook 2024 (undergraduate regulations, 5th revision).
  "rawalpindi/riphah-rawalpindi": {
    h1: "Riphah GPA Calculator & CGPA Calculator (Riphah International University)",
    heroDescription:
      "Free Riphah GPA calculator and CGPA calculator using the official undergraduate marks table: 80 and above is 4.0, 70 is 3.0, 60 is 2.0 and 50 is 1.0. Pass mark 50.",
    metaTitle: "Riphah GPA Calculator & CGPA Calculator",
    metaDescriptions: [
      "Free Riphah GPA and CGPA calculator using the official marks table: A+/A 4.0, B+ 3.4-3.7, C 2.0-2.3, D 1.0-1.3. Pass mark 50, probation and Dean's List rules.",
      "Free Riphah GPA and CGPA calculator using the official marks table: A+/A 4.0, B+ 3.4-3.7, C 2.0-2.3, D 1.0-1.3.",
      "Free Riphah GPA and CGPA calculator with the official marks table (80+ = 4.0, 50 = 1.0).",
      "Free Riphah GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 3, grade: "B" },
      { creditHours: 3, grade: "C+" },
      { creditHours: 2, grade: "A-" },
    ],
    secondSemester: { gpa: 3.0, creditHours: 17 },
    sections: [
      {
        id: "riphah-scale",
        heading: "Riphah marks, grades and grade points",
        paragraphs: [
          "Riphah's Academic Regulations of Undergraduate Programs (5th Revision, 2024) set a marks range for each grade, and the grade point rises by 0.1 for every mark above the bottom of the band. 90 and above is A+ and 80 to 89 is A, both a flat 4.0. 78 to 79 is A- (3.8 to 3.9), 74 to 77 is B+ (3.4 to 3.7), 70 to 73 is B (3.0 to 3.3), 68 to 69 is B- (2.8 to 2.9), 64 to 67 is C+ (2.4 to 2.7), 60 to 63 is C (2.0 to 2.3), 58 to 59 is C- (1.8 to 1.9), 54 to 57 is D+ (1.4 to 1.7) and 50 to 53 is D (1.0 to 1.3). Below 50 is F.",
          "So 78 gives 3.8, 74 gives 3.4 and 60 gives 2.0. The calculator uses the lowest point of each band, so a mark higher inside the band earns slightly more on your result. SGPA is the sum of credit hours times grade points divided by the semester's credit hours (W and I excluded), and marks are rounded once per course, so 67.5 becomes 68.",
        ],
        table: {
          caption: "Riphah undergraduate marks and grade points",
          head: ["Marks", "Grade", "Grade points"],
          rows: [["90 and above", "A+", "4.0"], ["80 to 89", "A", "4.0"], ["78 to 79", "A-", "3.8 to 3.9"], ["74 to 77", "B+", "3.4 to 3.7"], ["70 to 73", "B", "3.0 to 3.3"], ["68 to 69", "B-", "2.8 to 2.9"], ["64 to 67", "C+", "2.4 to 2.7"], ["60 to 63", "C", "2.0 to 2.3"], ["58 to 59", "C-", "1.8 to 1.9"], ["54 to 57", "D+", "1.4 to 1.7"], ["50 to 53", "D", "1.0 to 1.3"], ["Below 50", "F", "0"]],
        },
        source: { label: "Riphah International University Student Handbook 2024, Academic Regulations of Undergraduate Programs (5th Revision), clause 10a, checked December 2026. MBBS, BDS and council-governed programmes can follow their own rules.", href: "https://riphah.edu.pk/downloads/Riphah-StudentHandbook2024.pdf" },
      },
      {
        id: "riphah-rules",
        heading: "Riphah pass mark, probation and Dean's List rules",
        paragraphs: [
          "The pass mark is 50% per course, and F counts in your GPA. You need a CGPA of 2.0 throughout your studies. A CGPA below 2.0 at the end of a regular semester earns a probation warning, the count goes up each such semester, and at three probations you are relegated until your CGPA is back to 2.00. A first-semester GPA below 1.0 means dismissal.",
          "You can repeat a course graded D, F or W. The old grade becomes R, the new grade is used in your GPA, and if the new grade is lower the previous grade stays. The Dean's List needs an SGPA of 3.5 and the Vice Chancellor's List 3.7, with no repeated course or disciplinary punishment. The Zulfiqar Gold Medal needs the batch's highest CGPA, at least 3.5, with C or better in every course. A semester carries 9 to 18 credit hours.",
        ],
        links: [{ label: "Check what GPA you need", href: "/target-gpa-calculator" }],
        source: { label: "Riphah Student Handbook 2024, Academic Regulations of Undergraduate Programs, pages 43 to 48, checked December 2026", href: "https://riphah.edu.pk/downloads/Riphah-StudentHandbook2024.pdf" },
      },
    ],
    extraFaq: [
      { question: "What is the grading system at Riphah International University?", answer: "90+ is A+ and 80 to 89 is A (both 4.0), 78 to 79 A-, 74 to 77 B+, 70 to 73 B, 68 to 69 B-, 64 to 67 C+, 60 to 63 C, 58 to 59 C-, 54 to 57 D+, 50 to 53 D and below 50 is F. Points rise 0.1 per mark inside each band." },
      { question: "What is the pass mark at Riphah?", answer: "50% in each course. Below 50 is an F." },
      { question: "What CGPA do you need at Riphah to avoid probation?", answer: "2.0. A CGPA below 2.0 at the end of a regular semester brings a probation warning, and three probations lead to relegation." },
      { question: "What SGPA is needed for the Riphah Dean's List?", answer: "3.5 or more in a regular semester, with no repeated course and no disciplinary punishment. The Vice Chancellor's List needs 3.7." },
    ],
  },

  // LUMS Undergraduate Student Handbook 2026-2027; relative grading.
  "lahore/lums": {
    h1: "LUMS GPA Calculator & CGPA Calculator",
    heroDescription:
      "Free LUMS GPA calculator and CGPA calculator: A+ and A are 4.0, A- 3.7, B+ 3.3. Grading is relative, so pick your letter grade, then check probation and honours rules.",
    metaTitle: "LUMS GPA Calculator & CGPA Calculator",
    metaDescriptions: [
      "Free LUMS GPA and CGPA calculator: A+/A 4.0, A- 3.7, B+ 3.3, D 1.0. Relative grading, probation below 2.00, Dean's Honour List 3.60 and graduation honours.",
      "Free LUMS GPA and CGPA calculator: A+/A 4.0, A- 3.7, B+ 3.3, D 1.0. Relative grading, probation below 2.00, Dean's Honour List 3.60 and.",
      "Free LUMS GPA and CGPA calculator: A = 4.0, A- = 3.7, D = 1.0.",
      "Free LUMS GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "A-" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 3, grade: "B" },
      { creditHours: 4, grade: "A" },
    ],
    secondSemester: { gpa: 3.4, creditHours: 16 },
    sections: [
      {
        id: "lums-scale",
        heading: "LUMS grade points and how grades are assigned",
        paragraphs: [
          "LUMS publishes no marks ranges. Grading is relative to the class, although some courses use absolute grading, which the course outline states, and A+ and F are absolute grades. A+ and A are both worth 4.0. The scale then runs A- 3.7, B+ 3.3, B 3.0, B- 2.7, C+ 2.3, C 2.0, C- 1.7, D 1.0 and F 0.0.",
          "Semester GPA is the sum of grade points times credit hours divided by the credit hours taken that semester, with F in the denominator and W out of it. CGPA uses all LUMS courses since you joined, and a worked example in the handbook gives 38.4 / 15 = 2.56 for one semester.",
        ],
        table: {
          caption: "LUMS grade points",
          head: ["Grade", "Grade points"],
          rows: [["A+", "4.0"], ["A", "4.0"], ["A-", "3.7"], ["B+", "3.3"], ["B", "3.0"], ["B-", "2.7"], ["C+", "2.3"], ["C", "2.0"], ["C-", "1.7"], ["D", "1.0"], ["F", "0.0"]],
        },
        source: { label: "LUMS Student Handbook, Undergraduate Programme 2026-2027, sections 21.2 to 21.4, checked December 2026", href: "https://sdsbadvising.lums.edu.pk/sites/default/files/2026-09/Student%20Handbook%20-%20Undergraduate%20Programme%202026-2027.pdf" },
      },
      {
        id: "lums-rules",
        heading: "LUMS probation, repeat and Dean's Honour List rules",
        paragraphs: [
          "A warning letter goes out if your semester GPA is below 2.00, or your CGPA is between 2.00 and 2.50. A CGPA below 2.00 at the end of a regular semester puts you on probation, and a CGPA below 2.00 in two consecutive regular semesters means separation. Probation runs at most two semesters. You need a CGPA of 2.00 to graduate, with at least 130 credit hours for most degrees.",
          "If you repeat a course graded C- or below, the new grade replaces the old one in your CGPA and both stay on the transcript. If the old grade was C or above, the two are averaged. The Dean's Honour List needs a semester GPA of 3.60 or more with at least 16 credit hours. Graduation honours are Merit from 3.10, High Merit from 3.30, Distinction from 3.60 and High Distinction from 3.8.",
        ],
        links: [{ label: "Check what GPA you need", href: "/target-gpa-calculator" }],
        source: { label: "LUMS Student Handbook, Undergraduate Programme 2026-2027, sections 12, 26 and 27, checked December 2026. Earlier batches may follow older handbooks.", href: "https://sdsbadvising.lums.edu.pk/sites/default/files/2026-09/Student%20Handbook%20-%20Undergraduate%20Programme%202026-2027.pdf" },
      },
    ],
    extraFaq: [
      { question: "What is the LUMS grading scale?", answer: "A+ and A are 4.0, A- 3.7, B+ 3.3, B 3.0, B- 2.7, C+ 2.3, C 2.0, C- 1.7, D 1.0 and F 0.0. Grading is relative to the class." },
      { question: "What CGPA do you need to graduate from LUMS?", answer: "2.00, with at least 130 credit hours for most degrees." },
      { question: "What GPA is needed for the LUMS Dean's Honour List?", answer: "A semester GPA of 3.60 or more with at least 16 credit hours in a Fall or Spring semester." },
      { question: "If you retake a course at LUMS, which grade counts?", answer: "If the old grade was C- or below, the new grade replaces it. If the old grade was C or above, both grades are averaged." },
    ],
  },

  // UMT Undergraduate Participants' Handbook 2025-26; relative grading.
  "lahore/umt-lahore": {
    h1: "UMT GPA Calculator & CGPA Calculator (University of Management and Technology)",
    heroDescription:
      "Free UMT GPA calculator and CGPA calculator: A+/A 4.0, A- 3.7, B+ 3.3. UMT grades relatively, so pick your letter grade, then check the probation and medal rules.",
    metaTitle: "UMT GPA Calculator & CGPA Calculator",
    metaDescriptions: [
      "Free UMT Lahore GPA and CGPA calculator: A+/A 4.0, A- 3.7, B+ 3.3, C- 1.7. Relative grading, pass mark 50%, probation and Patron's Medal 3.80.",
      "Free UMT Lahore GPA and CGPA calculator: A = 4.0, A- = 3.7, C- = 1.7.",
      "Free UMT GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "A-" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 3, grade: "B" },
      { creditHours: 1, grade: "A" },
    ],
    secondSemester: { gpa: 3.3, creditHours: 16 },
    sections: [
      {
        id: "umt-scale",
        heading: "UMT grade points and relative grading",
        paragraphs: [
          "UMT grades on a relative (normal-curve) system, so the Undergraduate Participants' Handbook 2025-26 gives no fixed marks bands. Engineering courses set a minimum marks threshold with the department chairperson, and above it students are ranked and graded from A+ down to C-. A+ and A are both 4.0, then A- 3.7, B+ 3.3, B 3.0, B- 2.7, C+ 2.3, C 2.0, C- 1.7 and F 0.0.",
          "To pass a course you must obtain 50% marks. GPA is the sum of credit hours times grade points divided by the semester's credit hours, and CGPA is the same sum across all semesters. P, I, W, S, NC, AU, IP and SA carry no grade points.",
        ],
        table: {
          caption: "UMT grade points",
          head: ["Grade", "Grade points"],
          rows: [["A+", "4.0"], ["A", "4.0"], ["A-", "3.7"], ["B+", "3.3"], ["B", "3.0"], ["B-", "2.7"], ["C+", "2.3"], ["C", "2.0"], ["C-", "1.7"], ["F", "0.0"]],
        },
        source: { label: "UMT Undergraduate Participants' Handbook 2025-26, sections 3.3 to 3.6, checked December 2026", href: "https://admin.umt.edu.pk/Media/Site/UMT/SubSites/ORG/FileManager/2026/may/Handbook%20Undergraduate%20Studies%202025-26%20050526.pdf" },
      },
      {
        id: "umt-rules",
        heading: "UMT probation, repeat and medal rules",
        paragraphs: [
          "A CGPA below 2.00 is a warning. After the warning, a CGPA below 1.75 puts you on first probation, then second probation after two consecutive semesters and third probation after three. After the third you cannot register new courses until your CGPA is above 2.0. You need a CGPA of 2.00 to graduate and can take up to 18 credit hours in a regular semester.",
          "You can repeat an F, SA or W course, or any course graded C- or below. Both grades show on the transcript but only the higher grade counts in your CGPA. The Rector's Merit Award needs a semester GPA of 4.00 and the Dean's Merit Award 3.70 (MBA professional 3.80), with no F, SA, W or repeat. The Patron's Medal (gold) needs the program's highest CGPA, at least 3.80, and the Rector's Medal (silver) at least 3.70.",
        ],
        links: [{ label: "Check what GPA you need", href: "/target-gpa-calculator" }],
        source: { label: "UMT Undergraduate Participants' Handbook 2025-26, sections 2.7, 2.19, 3.7 and 5, checked December 2026", href: "https://admin.umt.edu.pk/Media/Site/UMT/SubSites/ORG/FileManager/2026/may/Handbook%20Undergraduate%20Studies%202025-26%20050526.pdf" },
      },
    ],
    extraFaq: [
      { question: "What is the grading system at UMT?", answer: "A+ and A are 4.0, A- 3.7, B+ 3.3, B 3.0, B- 2.7, C+ 2.3, C 2.0, C- 1.7 and F 0.0. UMT grades relatively, so there are no fixed marks bands." },
      { question: "What is the pass mark at UMT?", answer: "50% marks." },
      { question: "What is the minimum CGPA to graduate from UMT?", answer: "2.00." },
      { question: "What CGPA is needed for the UMT gold medal?", answer: "At least 3.80 and the highest CGPA in the program, with no repeat course for improvement." },
    ],
  },

  // LCWU Examination Regulations (amended 2025), BS semester system.
  "lahore/lcwu": {
    h1: "LCWU GPA Calculator & CGPA Calculator (Lahore College for Women University)",
    heroDescription:
      "Free LCWU GPA calculator and CGPA calculator using the official marks table: 85+ is A+ (4.0), 60 is C+ (2.3), 50 is D (1.0). Minimum graduation CGPA 2.30.",
    metaTitle: "LCWU GPA Calculator & CGPA Calculator",
    metaDescriptions: [
      "Free LCWU GPA and CGPA calculator with the official marks table: 85+ = A+ 4.0, 80-84 = A 3.7, 50 = D 1.0. Minimum CGPA 2.30, probation and medal rules.",
      "Free LCWU GPA and CGPA calculator with the official marks table: 85+ = A+ 4.0, 80-84 = A 3.7, 50 = D 1.0.",
      "Free LCWU GPA and CGPA calculator with the official marks table (85+ = 4.0, 50 = 1.0).",
      "Free LCWU GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A+" },
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 3, grade: "B" },
      { creditHours: 2, grade: "A+" },
    ],
    secondSemester: { gpa: 3.3, creditHours: 17 },
    sections: [
      {
        id: "lcwu-scale",
        heading: "LCWU marks, grades and grade points",
        paragraphs: [
          "LCWU's Examination Regulations (amended July 2025) give a marks range for each grade: 85 and above is A+ (4.0), 80 to 84 is A (3.7), 75 to 79 is B+ (3.3), 70 to 74 is B (3.0), 65 to 69 is B- (2.7), 60 to 64 is C+ (2.3), 55 to 59 is C (2.0), 51 to 54 is C- (1.7) and exactly 50 is D (1.0). Below 50 is F.",
          "A course needs 50% of internal assessment and final exam combined, with no grace marks. GPA is the sum of credit hours times grade points divided by the semester's credit hours, and CGPA is the same over the whole programme. Theory marks are 30% mid-semester, 20% sessional and 50% final.",
        ],
        table: {
          caption: "LCWU marks, grades and grade points",
          head: ["Marks", "Grade", "Grade points"],
          rows: [["85 and above", "A+", "4.0"], ["80 to 84", "A", "3.7"], ["75 to 79", "B+", "3.3"], ["70 to 74", "B", "3.0"], ["65 to 69", "B-", "2.7"], ["60 to 64", "C+", "2.3"], ["55 to 59", "C", "2.0"], ["51 to 54", "C-", "1.7"], ["50", "D", "1.0"], ["Below 50", "F", "0.0"]],
        },
        source: { label: "LCWU Examination Regulations (Syndicate 2022, amended 2024 and 2025), clause 1.9.2, checked December 2026", href: "https://www.lcwu.edu.pk/images/2026/download/FinalExaminationRegulations2025.pdf" },
      },
      {
        id: "lcwu-rules",
        heading: "LCWU minimum CGPA, probation and medal rules",
        paragraphs: [
          "You need a CGPA of at least 2.30 at the end of the programme to graduate with a BS, higher than the 2.00 at many universities, and 120 to 144 credit hours with every course passed. A CGPA from 1.00 to 2.00 at the end of any semester means probation, and failing to reach 2.00 in that semester brings Last Probation, then re-admission.",
          "An F course must be repeated, with two chances to pass it. You can improve a course graded below B- once, and if the repeat does not improve the grade the previous grade is kept. Gold and Silver Medals and Certificates of Merit go to the first two positions in a major with at least 10 graduates, with a CGPA of 3.70 and every semester passed at the first attempt.",
        ],
        links: [{ label: "Check what GPA you need", href: "/target-gpa-calculator" }],
        source: { label: "LCWU Examination Regulations 2025, clauses 3.5 to 3.9, checked December 2026. The Fine Arts, Design and Pharmacy programmes may run annual systems.", href: "https://www.lcwu.edu.pk/images/2026/download/FinalExaminationRegulations2025.pdf" },
      },
    ],
    extraFaq: [
      { question: "What is the grading system at LCWU?", answer: "85+ is A+ (4.0), 80 to 84 A (3.7), 75 to 79 B+ (3.3), 70 to 74 B (3.0), 65 to 69 B- (2.7), 60 to 64 C+ (2.3), 55 to 59 C (2.0), 51 to 54 C- (1.7), 50 is D (1.0) and below 50 is F." },
      { question: "What is the minimum CGPA to graduate from LCWU?", answer: "2.30 at the end of the programme." },
      { question: "What is the pass mark at LCWU?", answer: "50% in internal assessment and final exam combined, with no grace marks." },
      { question: "What CGPA is needed for an LCWU gold medal?", answer: "At least 3.70, with every semester passed at the first attempt and a major of at least 10 graduates." },
    ],
  },

  // Bahria University Student Handbook Spring 2026 (shared by all campuses).
  "islamabad/bahria-islamabad": {
    h1: "Bahria Islamabad GPA Calculator & CGPA Calculator",
    heroDescription:
      "Free Bahria Islamabad GPA calculator and CGPA calculator using Bahria's official marks table: 85+ is A (4.00), 50 to 52 is D (1.00). Pass mark 50%, minimum CGPA 2.00.",
    metaTitle: "Bahria Islamabad GPA Calculator & CGPA Calculator",
    metaDescriptions: [
      "Free Bahria Islamabad GPA and CGPA calculator with the official marks table: 85+ = A 4.00, 80-84 = A- 3.67, 50-52 = D 1.00. Probation, repeat and Honours rules.",
      "Free Bahria Islamabad GPA and CGPA calculator with the official marks table: 85+ = A 4.00, 80-84 = A- 3.67, 50-52 = D 1.00.",
      "Free Bahria Islamabad GPA and CGPA calculator with the official marks table (85+ = 4.00, 50 = 1.00).",
      "Free Bahria Islamabad GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "A-" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 3, grade: "B" },
      { creditHours: 2, grade: "C+" },
    ],
    secondSemester: { gpa: 3.1, creditHours: 17 },
    sections: [
      {
        id: "bahria-scale",
        heading: "Bahria Islamabad marks, grades and grade points",
        paragraphs: [
          "Bahria's Student Handbook (Spring 2026) uses one table for bachelor's degrees at all campuses: 85 and above is A (4.00), 80 to 84 is A- (3.67), 75 to 79 is B+ (3.33), 71 to 74 is B (3.00), 68 to 70 is B- (2.67), 64 to 67 is C+ (2.33), 60 to 63 is C (2.00), 57 to 59 is C- (1.67), 53 to 56 is D+ (1.33), 50 to 52 is D (1.00) and below 50 is F.",
          "The pass mark for undergraduate courses is 50% (60% for MBA, MS and MPhil). GPA is the sum of credit hours times grade points divided by the semester's credit hours, and CGPA covers every credit course from admission. One credit is 16 contact hours.",
        ],
        table: {
          caption: "Bahria University marks, grades and grade points",
          head: ["Marks", "Grade", "Grade points"],
          rows: [["85 and above", "A", "4.00"], ["80 to 84", "A-", "3.67"], ["75 to 79", "B+", "3.33"], ["71 to 74", "B", "3.00"], ["68 to 70", "B-", "2.67"], ["64 to 67", "C+", "2.33"], ["60 to 63", "C", "2.00"], ["57 to 59", "C-", "1.67"], ["53 to 56", "D+", "1.33"], ["50 to 52", "D", "1.00"], ["Below 50", "F", "0.00"]],
        },
        source: { label: "Bahria University Student Handbook (Spring 2026), clause 5.3.1, checked December 2026. The handbook covers the university and its campuses.", href: "https://www.bahria.edu.pk/content/Downloads/bc6e597b-797e-4524-8ead-6bdf8827bd07.pdf" },
      },
      {
        id: "bahria-rules",
        heading: "Bahria probation, repeat and Honours rules",
        paragraphs: [
          "A CGPA below 2.0 puts a BBA, BEE or BS student on probation (the first semester uses GPA), and failing to reach the minimum in the semester after two consecutive probations means you are dropped. Reaching 2.0, summer included, resets the count. You need a CGPA of 2.0 to graduate, and a regular semester carries at least 9 credit hours and up to 18 outside engineering.",
          "You can repeat a course graded C+ or lower with your head of department's approval. All attempts show on the transcript and the highest grade counts. Summer session is for failed courses or grades below B, up to 2 courses. The Rector's Honours List needs a semester CGPA of 3.90, and Gold and Silver Medals need a CGPA of at least 3.60 with no repeat, withdrawal or summer course.",
        ],
        links: [{ label: "Check what GPA you need", href: "/target-gpa-calculator" }],
        source: { label: "Bahria University Student Handbook (Spring 2026), clauses 1.17, 5.4 to 5.9, checked December 2026", href: "https://www.bahria.edu.pk/content/Downloads/bc6e597b-797e-4524-8ead-6bdf8827bd07.pdf" },
      },
    ],
    extraFaq: [
      { question: "What is the grading system at Bahria Islamabad?", answer: "85+ is A (4.00), 80 to 84 A- (3.67), 75 to 79 B+ (3.33), 71 to 74 B (3.00), 68 to 70 B- (2.67), 64 to 67 C+ (2.33), 60 to 63 C (2.00), 57 to 59 C- (1.67), 53 to 56 D+ (1.33), 50 to 52 D (1.00) and below 50 is F." },
      { question: "What is the pass mark at Bahria University?", answer: "50% for undergraduate courses." },
      { question: "What is the minimum CGPA to graduate from Bahria University?", answer: "2.00 for undergraduate degrees." },
      { question: "What CGPA puts you on probation at Bahria University?", answer: "Below 2.0. After two consecutive probations without reaching 2.0, you are dropped." },
    ],
  },

  // Bahria University Student Handbook Spring 2026 (shared by all campuses).
  "karachi/bahria-karachi": {
    h1: "Bahria Karachi GPA Calculator & CGPA Calculator",
    heroDescription:
      "Free Bahria Karachi GPA calculator and CGPA calculator using Bahria's official marks table: 85+ is A (4.00), 50 to 52 is D (1.00). Pass mark 50%, minimum CGPA 2.00.",
    metaTitle: "Bahria Karachi GPA Calculator & CGPA Calculator",
    metaDescriptions: [
      "Free Bahria Karachi GPA and CGPA calculator with the official marks table: 85+ = A 4.00, 80-84 = A- 3.67, 50-52 = D 1.00. Probation, repeat and Honours rules.",
      "Free Bahria Karachi GPA and CGPA calculator with the official marks table: 85+ = A 4.00, 80-84 = A- 3.67, 50-52 = D 1.00.",
      "Free Bahria Karachi GPA and CGPA calculator with the official marks table (85+ = 4.00, 50 = 1.00).",
      "Free Bahria Karachi GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "A-" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 3, grade: "B" },
      { creditHours: 2, grade: "C+" },
    ],
    secondSemester: { gpa: 3.1, creditHours: 17 },
    sections: [
      {
        id: "bahria-scale",
        heading: "Bahria Karachi marks, grades and grade points",
        paragraphs: [
          "Bahria's Student Handbook (Spring 2026) uses one table for bachelor's degrees at all campuses: 85 and above is A (4.00), 80 to 84 is A- (3.67), 75 to 79 is B+ (3.33), 71 to 74 is B (3.00), 68 to 70 is B- (2.67), 64 to 67 is C+ (2.33), 60 to 63 is C (2.00), 57 to 59 is C- (1.67), 53 to 56 is D+ (1.33), 50 to 52 is D (1.00) and below 50 is F.",
          "The pass mark for undergraduate courses is 50% (60% for MBA, MS and MPhil). GPA is the sum of credit hours times grade points divided by the semester's credit hours, and CGPA covers every credit course from admission. One credit is 16 contact hours.",
        ],
        table: {
          caption: "Bahria University marks, grades and grade points",
          head: ["Marks", "Grade", "Grade points"],
          rows: [["85 and above", "A", "4.00"], ["80 to 84", "A-", "3.67"], ["75 to 79", "B+", "3.33"], ["71 to 74", "B", "3.00"], ["68 to 70", "B-", "2.67"], ["64 to 67", "C+", "2.33"], ["60 to 63", "C", "2.00"], ["57 to 59", "C-", "1.67"], ["53 to 56", "D+", "1.33"], ["50 to 52", "D", "1.00"], ["Below 50", "F", "0.00"]],
        },
        source: { label: "Bahria University Student Handbook (Spring 2026), clause 5.3.1, checked December 2026. The handbook covers the university and its campuses.", href: "https://www.bahria.edu.pk/content/Downloads/bc6e597b-797e-4524-8ead-6bdf8827bd07.pdf" },
      },
      {
        id: "bahria-rules",
        heading: "Bahria probation, repeat and Honours rules",
        paragraphs: [
          "A CGPA below 2.0 puts a BBA, BEE or BS student on probation (the first semester uses GPA), and failing to reach the minimum in the semester after two consecutive probations means you are dropped. Reaching 2.0, summer included, resets the count. You need a CGPA of 2.0 to graduate, and a regular semester carries at least 9 credit hours and up to 18 outside engineering.",
          "You can repeat a course graded C+ or lower with your head of department's approval. All attempts show on the transcript and the highest grade counts. Summer session is for failed courses or grades below B, up to 2 courses. The Rector's Honours List needs a semester CGPA of 3.90, and Gold and Silver Medals need a CGPA of at least 3.60 with no repeat, withdrawal or summer course.",
        ],
        links: [{ label: "Check what GPA you need", href: "/target-gpa-calculator" }],
        source: { label: "Bahria University Student Handbook (Spring 2026), clauses 1.17, 5.4 to 5.9, checked December 2026", href: "https://www.bahria.edu.pk/content/Downloads/bc6e597b-797e-4524-8ead-6bdf8827bd07.pdf" },
      },
    ],
    extraFaq: [
      { question: "What is the grading system at Bahria Karachi?", answer: "85+ is A (4.00), 80 to 84 A- (3.67), 75 to 79 B+ (3.33), 71 to 74 B (3.00), 68 to 70 B- (2.67), 64 to 67 C+ (2.33), 60 to 63 C (2.00), 57 to 59 C- (1.67), 53 to 56 D+ (1.33), 50 to 52 D (1.00) and below 50 is F." },
      { question: "What is the pass mark at Bahria University?", answer: "50% for undergraduate courses." },
      { question: "What is the minimum CGPA to graduate from Bahria University?", answer: "2.00 for undergraduate degrees." },
      { question: "What CGPA puts you on probation at Bahria University?", answer: "Below 2.0. After two consecutive probations without reaching 2.0, you are dropped." },
    ],
  },

  // SZABIST Student Handbook 2025-26 (Karachi).
  "karachi/szabist-karachi": {
    h1: "SZABIST GPA Calculator & CGPA Calculator (Karachi)",
    heroDescription:
      "Free SZABIST Karachi GPA calculator and CGPA calculator using the official marks table: 90+ is A+ (4.00), 60 to 62 is C (2.00). Passing grade C-, minimum CGPA 2.00.",
    metaTitle: "SZABIST GPA Calculator & CGPA Calculator",
    metaDescriptions: [
      "Free SZABIST Karachi GPA and CGPA calculator with the official marks table: 90+ = A+ 4.00, 85-89 = A 3.75, 55-59 = C- 1.50. Probation below 1.75, gold medal 3.20.",
      "Free SZABIST Karachi GPA and CGPA calculator with the official marks table: 90+ = A+ 4.00, 85-89 = A 3.75, 55-59 = C- 1.50.",
      "Free SZABIST Karachi GPA and CGPA calculator with the official marks table (90+ = 4.00).",
      "Free SZABIST GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A+" },
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "A-" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 3, grade: "B" },
    ],
    secondSemester: { gpa: 3.4, creditHours: 15 },
    sections: [
      {
        id: "szabist-scale",
        heading: "SZABIST marks, grades and grade points",
        paragraphs: [
          "SZABIST's Student Handbook 2025-26 has one grading table for all levels: 90 to 100 is A+ (4.00), 85 to 89 is A (3.75), 80 to 84 is A- (3.50), 75 to 79 is B+ (3.25), 70 to 74 is B (3.00), 66 to 69 is B- (2.75), 63 to 65 is C+ (2.50), 60 to 62 is C (2.00) and 55 to 59 is C- (1.50). Below 55 is F. Every grade except F is a pass, so the lowest passing grade is C- at 55 marks, and there are no grace marks.",
          "The handbook says grade points are averaged and does not spell out a credit-hour formula, so the calculator uses the standard credit-weighted average. Withdrawals earn no grade points, and an Incomplete that is not finished by the deadline becomes F.",
        ],
        table: {
          caption: "SZABIST marks, grades and grade points",
          head: ["Marks", "Grade", "Grade points"],
          rows: [["90 to 100", "A+", "4.00"], ["85 to 89", "A", "3.75"], ["80 to 84", "A-", "3.50"], ["75 to 79", "B+", "3.25"], ["70 to 74", "B", "3.00"], ["66 to 69", "B-", "2.75"], ["63 to 65", "C+", "2.50"], ["60 to 62", "C", "2.00"], ["55 to 59", "C-", "1.50"], ["Below 55", "F", "0.00"]],
        },
        source: { label: "SZABIST Student Handbook 2025-26 (Karachi), Rules Governing Grading, checked December 2026", href: "https://szabist.edu.pk/wp-content/uploads/2026/02/Student-Handbook-2025-26.pdf" },
      },
      {
        id: "szabist-rules",
        heading: "SZABIST probation, retake and medal rules",
        paragraphs: [
          "For undergraduates a CGPA below 1.75 means first probation, then second probation, then dismissal. Summer semesters do not count towards probation, and a student on probation can register for only N-2 courses. You need a CGPA of 2.00 to graduate (2.50 for master's) within 6 years, with at least 80% attendance.",
          "If you retake a course the better grade is used and shown on the final transcript. The Gold and Silver Medals go to the highest and second-highest CGPA in the graduating batch, with a CGPA of at least 3.20, a batch of at least 15 graduates and the degree finished in the minimum time. The Chancellor's Honor Roll needs a CGPA of 3.50 at graduation.",
        ],
        links: [{ label: "Check what GPA you need", href: "/target-gpa-calculator" }],
        source: { label: "SZABIST Student Handbook 2025-26 (Karachi), grading, probation and degree requirements, checked December 2026", href: "https://szabist.edu.pk/wp-content/uploads/2026/02/Student-Handbook-2025-26.pdf" },
      },
    ],
    extraFaq: [
      { question: "What is the grading system at SZABIST?", answer: "90 to 100 is A+ (4.00), 85 to 89 A (3.75), 80 to 84 A- (3.50), 75 to 79 B+ (3.25), 70 to 74 B (3.00), 66 to 69 B- (2.75), 63 to 65 C+ (2.50), 60 to 62 C (2.00), 55 to 59 C- (1.50) and below 55 is F." },
      { question: "What is the minimum CGPA to graduate from SZABIST?", answer: "2.00 for undergraduate degrees." },
      { question: "What CGPA puts you on probation at SZABIST?", answer: "Below 1.75 for undergraduates. Then comes second probation and then dismissal." },
      { question: "What is the passing mark at SZABIST?", answer: "55 marks, which is a C- worth 1.50. Below 55 is an F." },
    ],
  },

  // MUET Bachelor of Degree Courses Regulations 2019; own scale.
  "jamshoro/mehran-university": {
    h1: "MUET GPA Calculator & CGPA Calculator (Mehran University)",
    heroDescription:
      "Free MUET GPA calculator and CGPA calculator using Mehran's own scale: A+ (over 90) is 4.0, A is 3.5, B+ is 3.0, C is 1.0. Minimum CGPA 2.00 to graduate.",
    metaTitle: "MUET GPA Calculator & CGPA Calculator",
    metaDescriptions: [
      "Free MUET Mehran GPA and CGPA calculator with the official scale: A+ 4.0, A 3.5, B+ 3.0, B 2.5, C+ 2.0, C 1.0, F below 50. Minimum CGPA 2.00, repeat and probation rules.",
      "Free MUET Mehran GPA and CGPA calculator with the official scale: A+ 4.0, A 3.5, B+ 3.0, B 2.5, C+ 2.0, C 1.0, F below 50.",
      "Free MUET Mehran GPA and CGPA calculator: A+ = 4.0, A = 3.5, C = 1.0, F below 50.",
      "Free MUET GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A+" },
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 3, grade: "B" },
      { creditHours: 2, grade: "C+" },
    ],
    secondSemester: { gpa: 2.9, creditHours: 17 },
    sections: [
      {
        id: "muet-scale",
        heading: "MUET marks, grades and grade points",
        paragraphs: [
          "Mehran's Bachelor of Degree Courses Regulations 2019 use their own scale, not the usual plus/minus table. Above 90% is A+ (4.0), 83 to 90% is A (3.5), 75 to 82% is B+ (3.0), 65 to 74% is B (2.5), 60 to 64% is C+ (2.0) and 50 to 59% is C (1.0). Below 50% is F. The same table applies to theory, practical and project, and a fraction of a mark counts as a whole mark.",
          "A quality point is the grade value times the credit hours. GPA is the sum of quality points divided by the semester's credit hours, and CGPA is the same over all courses appeared. The lowest pass is 50%, a C worth 1.0. These rules apply from the 2019 batch, and earlier batches may follow the older term system.",
        ],
        table: {
          caption: "MUET marks, grades and grade points",
          head: ["Marks", "Grade", "Grade points"],
          rows: [["Above 90%", "A+", "4.0"], ["83 to 90%", "A", "3.5"], ["75 to 82%", "B+", "3.0"], ["65 to 74%", "B", "2.5"], ["60 to 64%", "C+", "2.0"], ["50 to 59%", "C", "1.0"], ["Below 50%", "F", "0.0"]],
        },
        source: { label: "MUET Regulations (Revised) for the General Scheme of Studies for Bachelor's Degree Programs 2019 (Prospectus 2020-21, section 15), checked December 2026", href: "https://site.muet.edu.pk/sites/default/files/site_files/Prospectus%202020-21%20B.E.%20Degree%20Regulations.pdf" },
      },
      {
        id: "muet-rules",
        heading: "MUET repeat, probation and medal rules",
        paragraphs: [
          "You need a CGPA of 2.00 to graduate. If you finish below 2.00 you can be re-admitted to courses graded below C within the time limit. You must repeat an F, and you can repeat any course graded C or below. Both grades show on the transcript but only the better grade counts, marked (Imp).",
          "A GPA below 1.70 with all papers passed means probation and you need more than 2.0 next semester. A GPA of 1.7 or more with any F also means probation and a summer semester. A GPA below 1.7 in two consecutive semesters with F grades after summer means re-admission, allowed only twice. Medals and positions go only to students who passed every course at the first attempt, and you need 75% attendance to sit an exam.",
        ],
        links: [{ label: "Check what GPA you need", href: "/target-gpa-calculator" }],
        source: { label: "MUET Regulations 2019, sections 12, 13, 17, 25 and 28, checked December 2026", href: "https://site.muet.edu.pk/sites/default/files/site_files/Prospectus%202020-21%20B.E.%20Degree%20Regulations.pdf" },
      },
    ],
    extraFaq: [
      { question: "What is the grading system at MUET Jamshoro?", answer: "Above 90% is A+ (4.0), 83 to 90% A (3.5), 75 to 82% B+ (3.0), 65 to 74% B (2.5), 60 to 64% C+ (2.0), 50 to 59% C (1.0) and below 50% is F." },
      { question: "What is the minimum CGPA to graduate from MUET?", answer: "2.00 for BE and BS degrees." },
      { question: "Can you improve your grade at MUET?", answer: "Yes, you can repeat courses graded C or below. Both grades appear on the transcript, but only the better one counts in your CGPA." },
      { question: "What is the pass mark at MUET?", answer: "50%, which is a C worth 1.0 grade point." },
    ],
  },

  // University of Sindh Grading Policy page; two batch tables.
  "jamshoro/university-of-sindh": {
    h1: "University of Sindh GPA Calculator & CGPA Calculator (UoS)",
    heroDescription:
      "Free University of Sindh GPA calculator and CGPA calculator using the official table for the 2K21 batch onward: 85+ is 4.0, 80 is 3.6, 70 is 2.8, 60 is 2.0 and 50 is 1.0.",
    metaTitle: "University of Sindh GPA Calculator & CGPA Calculator",
    metaDescriptions: [
      "Free University of Sindh GPA and CGPA calculator with the official table (2K21 onward): 85-100 = 4.0, 80-84 = 3.6, 50-54 = 1.0. Minimum CGPA 2.00, probation and improvement rules.",
      "Free University of Sindh GPA and CGPA calculator with the official table (2K21 onward): 85-100 = 4.0, 80-84 = 3.6, 50-54 = 1.0.",
      "Free University of Sindh GPA and CGPA calculator with the official 2K21 table (85+ = 4.0, 50 = 1.0).",
      "Free University of Sindh GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A+" },
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 3, grade: "B" },
      { creditHours: 2, grade: "C+" },
    ],
    secondSemester: { gpa: 3.0, creditHours: 17 },
    sections: [
      {
        id: "uos-table",
        heading: "University of Sindh grading system: marks to grade points",
        paragraphs: [
          "The University of Sindh uses absolute grading, and its Grading Policy page gives a table for the 2K21 batch onward: 85 to 100 marks is 4.0, 80 to 84 is 3.6, 75 to 79 is 3.2, 70 to 74 is 2.8, 65 to 69 is 2.4, 60 to 64 is 2.0, 55 to 59 is 1.5 and 50 to 54 is 1.0. Below 50 is F. The official page prints only the letters A, B, C and D for these rows, so the calculator labels the pairs A+ and A, B+ and B, C+ and C, and D+ and D to tell them apart.",
          "Batches 2K20 and earlier use a simpler table: 80 to 100 is A (4), 60 to 79 is B (3), 50 to 59 is C (2), 40 to 49 is D (1) and below 40 is F. GPA is the sum of grade point times credit hours divided by the semester's credit hours, and CGPA is the same across all courses.",
        ],
        table: {
          caption: "University of Sindh marks and grade points (2K21 batch onward)",
          head: ["Marks", "Grade points"],
          rows: [["85 to 100", "4.0"], ["80 to 84", "3.6"], ["75 to 79", "3.2"], ["70 to 74", "2.8"], ["65 to 69", "2.4"], ["60 to 64", "2.0"], ["55 to 59", "1.5"], ["50 to 54", "1.0"], ["Below 50", "0 (F)"]],
        },
        source: { label: "University of Sindh Grading Policy / Fractionalized Grading Policy page, usindh.edu.pk, checked December 2026", href: "https://usindh.edu.pk/page/176" },
      },
      {
        id: "uos-rules",
        heading: "University of Sindh minimum CGPA, probation and improvement rules",
        paragraphs: [
          "You need a CGPA of at least 2.00 for a BA or BS (2.50 for MS, MPhil and PhD). If it is below 2.00 at the end of the final semester you can be allowed re-admission or improvement in courses graded below C, within the programme time limit. A 4-year BS needs 124 to 140 credit hours and gets 7 years in total from the 2K22 batch.",
          "Promotion from semester 1 to 2, 3 to 4 and 5 to 6 is automatic with enough attendance, and promotion from 2 to 3 needs a GPA of 1.75 over the previous two semesters. Below 1.75 you are promoted conditionally on probation, and if you don't clear the failed courses by the end of that semester your admission is cancelled. You can reappear or improve a failed or D course at the next session, one chance per course. The page doesn't say which grade counts after a repeat.",
        ],
        links: [{ label: "Check what GPA you need", href: "/target-gpa-calculator" }],
        source: { label: "University of Sindh Grading Policy page, usindh.edu.pk, checked December 2026. The page carries no issue date.", href: "https://usindh.edu.pk/page/176" },
      },
    ],
    extraFaq: [
      { question: "What is the grading system at the University of Sindh?", answer: "For the 2K21 batch onward, 85 to 100 is 4.0, 80 to 84 is 3.6, 75 to 79 is 3.2, 70 to 74 is 2.8, 65 to 69 is 2.4, 60 to 64 is 2.0, 55 to 59 is 1.5, 50 to 54 is 1.0 and below 50 is F." },
      { question: "What is the minimum CGPA for a BS degree at the University of Sindh?", answer: "2.00 for BA and BS, and 2.50 for MS, MPhil and PhD." },
      { question: "What happens if your GPA is below 1.75 at the University of Sindh?", answer: "If your GPA is below 1.75 over the previous two semesters you are promoted conditionally on probation, and your admission is cancelled if you don't clear the failed courses by the end of that semester." },
      { question: "What is the pass mark at the University of Sindh?", answer: "50% (a D worth 1.0) for the 2K21 batch onward, and 40% for 2K20 and earlier. The page does not state a separate pass-mark rule." },
    ],
  },

  // AKU Policy A002 and Undergraduate Handbook (Pakistan) 2026.
  "karachi/aga-khan-university": {
    h1: "Aga Khan University GPA Calculator & CGPA Calculator (AKU)",
    heroDescription:
      "Free Aga Khan University GPA calculator and CGPA calculator using the official marks table: 90+ is 4.0, 60 is C (2.0). C- is not a pass, and graduation needs CGPA 2.50.",
    metaTitle: "Aga Khan University GPA Calculator & CGPA Calculator",
    metaDescriptions: [
      "Free AKU GPA and CGPA calculator with the official marks table: A+/A 4.0, A- 3.7, B+ 3.3, C 2.0, C- 1.7 (not a pass). Minimum CGPA 2.50, probation and repeat rules.",
      "Free AKU GPA and CGPA calculator with the official marks table: A+/A 4.0, A- 3.7, B+ 3.3, C 2.0, C- 1.7 (not a pass).",
      "Free AKU GPA and CGPA calculator with the official marks table (A = 4.0, C = 2.0, C- not a pass).",
      "Free Aga Khan University GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "A-" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 3, grade: "B" },
      { creditHours: 2, grade: "A" },
    ],
    secondSemester: { gpa: 3.4, creditHours: 15 },
    sections: [
      {
        id: "aku-table",
        heading: "AKU marks, grades and grade points",
        paragraphs: [
          "AKU's assessment policy (A002, effective May 2026) gives a marks range for every grade on a 4.0 scale: A+ is 95 to 100 and A is 90 to 94, both 4.0, A- is 85 to 89 (3.7), B+ is 80 to 84 (3.3), B is 75 to 79 (3.0), B- is 70 to 74 (2.7), C+ is 65 to 69 (2.3), C is 60 to 64 (2.0) and C- is 55 to 59 (1.7). Below 55 is F.",
          "The lowest passing grade is C (60%). A C- is not a pass and earns one resit capped at C+, and an F means repeating the whole course with the grade capped at B. CGPA is the sum of credits times grade points divided by total credits attempted, and a worked example in the handbook gives 28.4 / 9 = 3.16. P, W, AG and AU grades are not counted in GPA. MBBS does not use GPA.",
        ],
        table: {
          caption: "AKU marks, grades and grade points",
          head: ["Marks", "Grade", "Grade points"],
          rows: [["95 to 100", "A+", "4.0"], ["90 to 94", "A", "4.0"], ["85 to 89", "A-", "3.7"], ["80 to 84", "B+", "3.3"], ["75 to 79", "B", "3.0"], ["70 to 74", "B-", "2.7"], ["65 to 69", "C+", "2.3"], ["60 to 64", "C", "2.0"], ["55 to 59", "C-", "1.7 (not a pass)"], ["Below 55", "F", "0.0"]],
        },
        source: { label: "AKU Policy A002 Assessment, Grades and Use of Anti-Plagiarism Software (effective 25 May 2026), Annex C, and the Undergraduate Programme Student Handbook (Pakistan, June 2026), checked December 2026", href: "https://www.aku.edu/admissions/Documents/policy-assessment-grades-and-use-of-anti-plagiarism-software-A002.pdf" },
      },
      {
        id: "aku-rules",
        heading: "AKU minimum CGPA, probation and MBBS rules",
        paragraphs: [
          "You need a CGPA of at least 2.50 to graduate. A semester GPA below 2.50 puts you on academic probation, and you leave it with a semester GPA and a CGPA of at least 2.50. If you don't, you are suspended for one full calendar year, and a second failure after you return means you are required to discontinue. You can appeal on extenuating circumstances.",
          "If you repeat a course the new grade replaces the old one, even if it is lower. With the Dean's permission you can repeat a C or C+ once to improve it, shown as Imp. A full-time load is at least 15 credit hours, usually 15 to 18, and a four-year degree must be finished within 6 years. MBBS has pass/fail certifying exams with Honours at 80% and High Honours at 85%.",
        ],
        links: [{ label: "Check what GPA you need", href: "/target-gpa-calculator" }],
        source: { label: "AKU Policy UG-017 Academic Progression Policy (November 2023) and the Undergraduate Handbook (Pakistan, June 2026), checked December 2026. No separate BScN rules were found.", href: "https://www.aku.edu/admissions/Documents/undergraduate-handbook-pakistan.pdf" },
      },
    ],
    extraFaq: [
      { question: "What is the grading scale at Aga Khan University?", answer: "A+ (95 to 100) and A (90 to 94) are 4.0, A- 85 to 89 is 3.7, B+ 80 to 84 is 3.3, B 75 to 79 is 3.0, B- 70 to 74 is 2.7, C+ 65 to 69 is 2.3, C 60 to 64 is 2.0, C- 55 to 59 is 1.7 and below 55 is F." },
      { question: "What is the minimum CGPA to graduate from AKU?", answer: "2.50. A semester GPA below 2.50 puts you on probation." },
      { question: "What is the pass mark at Aga Khan University?", answer: "C, which is 60%. A C- gets one resit capped at C+, and an F means repeating the course with the grade capped at B." },
      { question: "Does AKU use GPA for MBBS?", answer: "No. MBBS uses pass/fail certifying exams, with Honours at 80% and High Honours at 85%." },
    ],
  },

  // PIEAS Academic Rules for BS Programs, September 2023.
  "islamabad/pieas": {
    h1: "PIEAS GPA Calculator & CGPA Calculator",
    heroDescription:
      "Free PIEAS GPA calculator and CGPA calculator using the official BS marks table: 80+ is 4.00, 50 to 54 is C (2.00), 45 to 49 is D (1.00). Graduation needs CGPA 2.33.",
    metaTitle: "PIEAS GPA Calculator & CGPA Calculator",
    metaDescriptions: [
      "Free PIEAS GPA and CGPA calculator with the BS marks table: 80+ = 4.00, 75-79 = A- 3.67, 50-54 = C 2.00. Minimum CGPA 2.33, probation and gold medal rules.",
      "Free PIEAS GPA and CGPA calculator with the BS marks table: 80+ = 4.00, 75-79 = A- 3.67, 50-54 = C 2.00.",
      "Free PIEAS GPA and CGPA calculator with the BS marks table (80+ = 4.00, 50 = 2.00).",
      "Free PIEAS GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A+" },
      { creditHours: 3, grade: "A-" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 3, grade: "B" },
      { creditHours: 2, grade: "B-" },
    ],
    secondSemester: { gpa: 3.1, creditHours: 17 },
    sections: [
      {
        id: "pieas-table",
        heading: "PIEAS marks, grades and grade points",
        paragraphs: [
          "PIEAS's Academic Rules for BS Programs (revised September 2023, for intakes from Fall 2022) give a marks range for each grade out of 100: 85 and above is A+ and 80 to 84 is A, both 4.00. 75 to 79 is A- (3.67), 70 to 74 is B+ (3.33), 65 to 69 is B (3.00), 60 to 64 is B- (2.67), 55 to 59 is C+ (2.33), 50 to 54 is C (2.00), 45 to 49 is D (1.00) and below 45 is F.",
          "The semester minimum is 50% (grade C, GPA 2.0), and the degree minimum is a CGPA of 2.33. A D counts in your GPA but the course must be repeated to reach at least C. The calculator uses the standard credit-weighted average, because the PDF's formula text did not extract. You need 80% attendance with no relaxation.",
        ],
        table: {
          caption: "PIEAS BS marks, grades and grade points",
          head: ["Marks", "Grade", "Grade points"],
          rows: [["85 and above", "A+", "4.00"], ["80 to 84", "A", "4.00"], ["75 to 79", "A-", "3.67"], ["70 to 74", "B+", "3.33"], ["65 to 69", "B", "3.00"], ["60 to 64", "B-", "2.67"], ["55 to 59", "C+", "2.33"], ["50 to 54", "C", "2.00"], ["45 to 49", "D", "1.00"], ["Below 45", "F", "0.00"]],
        },
        source: { label: "PIEAS Academic Rules and Regulations for BS Programs (revised September 2023), section 1.9, checked December 2026. Earlier intakes may follow older rules.", href: "https://admissions.pieas.edu.pk/Academic_Rules/Academic_Rules_for_BS_Programs_for_Intake_Sesions_2022_and_Onward.pdf" },
      },
      {
        id: "pieas-rules",
        heading: "PIEAS probation, repeat and merit rules",
        paragraphs: [
          "A semester GPA below 2.33 puts you on probation, with 9 to 12 credit hours in the next semester. If you fail to reach 2.33 in the probation semester while also on probation in the last 2 semesters, you cease to be a student. A failed course gets at most 3 more attempts, and all attempts show on the transcript with only the best score counting in CGPA.",
          "You can repeat a course graded C or above once to improve your CGPA, up to 6 courses in a BS. The Certificate of Merit needs a CGPA of 3.75 with no failed or repeated credit course and no break in studies, and the Gold Medal goes to the first position among those who qualify. A semester carries 9 to 22 credit hours.",
        ],
        links: [{ label: "Check what GPA you need", href: "/target-gpa-calculator" }],
        source: { label: "PIEAS Academic Rules for BS Programs (2023), sections 1.9, 1.10, 1.14 and 1.16, checked December 2026", href: "https://admissions.pieas.edu.pk/Academic_Rules/Academic_Rules_for_BS_Programs_for_Intake_Sesions_2022_and_Onward.pdf" },
      },
    ],
    extraFaq: [
      { question: "What is the grading system at PIEAS?", answer: "85+ is A+ and 80 to 84 is A (both 4.00), 75 to 79 A- (3.67), 70 to 74 B+ (3.33), 65 to 69 B (3.00), 60 to 64 B- (2.67), 55 to 59 C+ (2.33), 50 to 54 C (2.00), 45 to 49 D (1.00) and below 45 is F." },
      { question: "What CGPA do you need to graduate from PIEAS?", answer: "2.33, which is C+." },
      { question: "How many probations before dismissal at PIEAS?", answer: "A semester GPA below 2.33 means probation. Failing to reach 2.33 in a third consecutive probation semester ends your enrolment." },
      { question: "What CGPA is needed for the PIEAS gold medal?", answer: "At least 3.75 with no failed or repeated credit course, and first position in your programme." },
    ],
  },

  // IMSciences Peshawar Semester Rules 2017 (updated July 2024).
  "peshawar/imsciences-peshawar": {
    h1: "IMSciences GPA Calculator & CGPA Calculator (Peshawar)",
    heroDescription:
      "Free IMSciences Peshawar GPA calculator and CGPA calculator using the official table: 87+ is 4.0, 60 is C (2.0), and 60% is the pass mark. Graduation needs CGPA 2.2.",
    metaTitle: "IMSciences GPA Calculator & CGPA Calculator",
    metaDescriptions: [
      "Free IMSciences Peshawar GPA and CGPA calculator with the official table: A+/A 4.0, B+ 3.5, B 3.0, C 2.0. Pass mark 60%, minimum CGPA 2.2, probation and gold medal rules.",
      "Free IMSciences Peshawar GPA and CGPA calculator with the official table: A+/A 4.0, B+ 3.5, B 3.0, C 2.0.",
      "Free IMSciences Peshawar GPA and CGPA calculator: A = 4.0, C = 2.0, pass mark 60%.",
      "Free IMSciences GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 3, grade: "B" },
      { creditHours: 3, grade: "C+" },
      { creditHours: 2, grade: "A+" },
    ],
    secondSemester: { gpa: 3.0, creditHours: 17 },
    sections: [
      {
        id: "ims-table",
        heading: "IMSciences marks, grades and grade points",
        paragraphs: [
          "IMSciences Peshawar's Semester Rules 2017 (updated through July 2024) give a 0 to 4 scale with no minus grades and no D: 91 to 100 is A+ (4.0), 87 to 90 is A (4.0), 80 to 86 is B+ (3.5), 72 to 79 is B (3.0), 66 to 71 is C+ (2.5) and 60 to 65 is C (2.0). Below 60 is F, so the pass mark is 60%, higher than at most universities. A fraction of a mark counts as a whole mark (59.5 or more is treated as 60), and GPA is rounded to two decimals.",
          "GPA is the sum of credit hours times grade points divided by the semester's credit hours, and CGPA is the same across all courses taken. Marks are 20% quizzes and assignments, 30% mid-term and 50% final, and you need 80% attendance in each course or you get an XF.",
        ],
        table: {
          caption: "IMSciences marks, grades and grade points",
          head: ["Marks", "Grade", "Grade points"],
          rows: [["91 to 100", "A+", "4.0"], ["87 to 90", "A", "4.0"], ["80 to 86", "B+", "3.5"], ["72 to 79", "B", "3.0"], ["66 to 71", "C+", "2.5"], ["60 to 65", "C", "2.0"], ["Below 60", "F", "0.0"]],
        },
        source: { label: "IMSciences Peshawar Semester Rules 2017 (Updated, amended to July 2024), rules 21 to 23, checked December 2026", href: "https://imsciences.edu.pk/files/Downloads/IMSciences%20Semester%20Rules%202017_july24.pdf" },
      },
      {
        id: "ims-rules",
        heading: "IMSciences minimum CGPA, probation and medal rules",
        paragraphs: [
          "You need a CGPA of at least 2.2 to graduate with a BBA or BS (2.5 for MS). A CGPA from 2.0 to 2.2 means one semester of probation, and below 2.0 you are dropped. If a probation student does not improve, their studies are detained for up to one year, once only, and failing to reach 2.2 after that means being dropped. A normal load is 15 to 18 credit hours.",
          "A repeated course's new grade replaces the old one. Only a C or C+ can be improved, once per course with the repeat fee, and if the new grade is lower the previous grade counts. The Gold Medal goes to the top graduate of the batch with a CGPA of at least 3.5, no grade below B, no failed or repeated course and the degree finished within the minimum duration plus 6 months.",
        ],
        links: [{ label: "Check what GPA you need", href: "/target-gpa-calculator" }],
        source: { label: "IMSciences Peshawar Semester Rules 2017 (Updated), rules 11, 12, 17, 24 and 35, checked December 2026", href: "https://imsciences.edu.pk/files/Downloads/IMSciences%20Semester%20Rules%202017_july24.pdf" },
      },
    ],
    extraFaq: [
      { question: "What is the pass mark at IMSciences Peshawar?", answer: "60%, which is a C worth 2.0. Below 60 is F." },
      { question: "What is the grading system at IMSciences?", answer: "A+ 91 to 100 and A 87 to 90 are 4.0, B+ 80 to 86 is 3.5, B 72 to 79 is 3.0, C+ 66 to 71 is 2.5, C 60 to 65 is 2.0 and below 60 is F." },
      { question: "What CGPA do you need to graduate from IMSciences?", answer: "2.2 for BBA, BS and similar programmes." },
      { question: "Can you improve a grade at IMSciences?", answer: "Only C or C+, once per course, with the repeat fee. If the new grade is lower, the old grade counts." },
    ],
  },

  // University of Balochistan Semester Rules 2017; per-mark scale.
  "quetta/university-of-balochistan": {
    h1: "University of Balochistan GPA Calculator & CGPA Calculator (UoB)",
    heroDescription:
      "Free University of Balochistan GPA calculator and CGPA calculator using UoB's per-mark scale: 80+ is 4.0, 75 is 3.5, 70 is 3.0, 60 is 2.0 and 50 is 1.0.",
    metaTitle: "University of Balochistan GPA Calculator & CGPA Calculator",
    metaDescriptions: [
      "Free University of Balochistan GPA and CGPA calculator with UoB's per-mark scale: 80+ = 4.0, 70 = 3.0, 60 = 2.0, 50 = 1.0. Pass mark 50%, minimum CGPA 2.0, repeat rules.",
      "Free University of Balochistan GPA and CGPA calculator with UoB's per-mark scale: 80+ = 4.0, 70 = 3.0, 60 = 2.0, 50 = 1.0.",
      "Free University of Balochistan GPA and CGPA calculator with UoB's per-mark scale (80+ = 4.0, 50 = 1.0).",
      "Free University of Balochistan GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 3, grade: "B" },
      { creditHours: 3, grade: "C+" },
      { creditHours: 2, grade: "A+" },
    ],
    secondSemester: { gpa: 3.0, creditHours: 17 },
    sections: [
      {
        id: "uob-scale",
        heading: "University of Balochistan marks to grade points",
        paragraphs: [
          "UoB's Semester Rules and Regulations (2017) convert each mark to a grade point. 90 and above is A+ and 85 to 89 is A, and 80 to 84 is A-, all worth 4.00. Below that every mark has its own value: 79 is 3.9, 75 is 3.5, 70 is 3.0, 65 is 2.5, 60 is 2.0, 55 is 1.5 and 50 is 1.0. Below 50 is F. Marks are rounded to a whole number, with .5 or more rounding up.",
          "The calculator uses the lowest point of each band (B+ 3.5, B 3.3, B- 3.0, C+ 2.6, C 2.3, C- 2.0, D 1.0), so use your exact grade point from the table for a precise result. GPA is the sum of credit hours times grade points divided by the semester's credit hours, and CGPA is the same across all semesters.",
        ],
        table: {
          caption: "University of Balochistan marks and grade points",
          head: ["Marks", "Grade point"],
          rows: [["90 and above", "4.00"], ["85 to 89", "4.00"], ["80 to 84", "4.00"], ["79", "3.9"], ["75", "3.5"], ["70", "3.0"], ["65", "2.5"], ["60", "2.0"], ["55", "1.5"], ["50", "1.0"], ["Below 50", "0 (F)"]],
        },
        source: { label: "University of Balochistan Semester Rules and Regulations for 4-Year BS (Hons) and 2-Year Master Programmes (2017), section 16.5, checked December 2026", href: "http://cms.uob.edu.pk/ugso/downloads/Semester%20Rules,%20University%20of%20Balochistan.pdf" },
      },
      {
        id: "uob-rules",
        heading: "University of Balochistan dropout, repeat and medal rules",
        paragraphs: [
          "The pass mark is 50% per course, and you need a CGPA of 2.0 to graduate (124 to 136 credit hours). The rules say there is no probation. Instead you are dropped from the rolls if your result falls below the minimum for your semester: a GPA of 1.00 in semester 1, a CGPA of 1.50 in semester 2, 1.75 in semester 3 and 2.00 from semester 4 to 8.",
          "If you fail you can sit a re-exam within 30 days (capped at 70 marks) or repeat the full course with 75% attendance, and the new grade replaces the old one. After finishing the degree you can improve up to 6 courses within six months of the final result. The Chancellor's Medal needs a CGPA of 4.00 with no failed or repeated course, and all honours need first-attempt passes. These are the 2017 rules, and I found no newer version.",
        ],
        links: [{ label: "Check what GPA you need", href: "/target-gpa-calculator" }],
        source: { label: "University of Balochistan Semester Rules (2017), sections 12, 13, 16, 22 and 25, checked December 2026", href: "http://cms.uob.edu.pk/ugso/downloads/Semester%20Rules,%20University%20of%20Balochistan.pdf" },
      },
    ],
    extraFaq: [
      { question: "What is the grading system at the University of Balochistan?", answer: "90 and above is A+, 85 to 89 is A and 80 to 84 is A-, all 4.00. 79 is 3.9, 75 is 3.5, 70 is 3.0, 65 is 2.5, 60 is 2.0, 55 is 1.5, 50 is 1.0 and below 50 is F." },
      { question: "What is the pass mark at the University of Balochistan?", answer: "50% per course." },
      { question: "Does the University of Balochistan have probation?", answer: "The rules say there is no probation. You are dropped from the rolls if your GPA or CGPA falls below the minimum for your semester (1.00, 1.50, 1.75, then 2.00 from semester 4)." },
      { question: "What CGPA do you need to graduate from the University of Balochistan?", answer: "2.0 for bachelor's and master's degrees." },
    ],
  },

  // Sukkur IBA Examinations Regulations 2024.
  "sukkur/sukkur-iba": {
    h1: "Sukkur IBA GPA Calculator & CGPA Calculator",
    heroDescription:
      "Free Sukkur IBA GPA calculator and CGPA calculator using the official marks table: 93+ is A (4.00), 60 to 63 is C- (1.67). Pass mark 60%, minimum CGPA 2.2.",
    metaTitle: "Sukkur IBA GPA Calculator & CGPA Calculator",
    metaDescriptions: [
      "Free Sukkur IBA GPA and CGPA calculator with the official marks table: 93+ = A 4.00, 87-92 = A- 3.67, 60-63 = C- 1.67. Pass mark 60%, minimum CGPA 2.2, probation and medals.",
      "Free Sukkur IBA GPA and CGPA calculator with the official marks table: 93+ = A 4.00, 87-92 = A- 3.67, 60-63 = C- 1.67.",
      "Free Sukkur IBA GPA and CGPA calculator with the official marks table (93+ = 4.00, 60 = 1.67).",
      "Free Sukkur IBA GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "A-" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 3, grade: "B" },
      { creditHours: 3, grade: "B-" },
    ],
    secondSemester: { gpa: 3.2, creditHours: 18 },
    sections: [
      {
        id: "sukkur-table",
        heading: "Sukkur IBA marks, grades and grade points",
        paragraphs: [
          "Sukkur IBA University's Examinations Regulations 2024 (applicable from Summer 2024) give a marks range for each grade: 93 to 100 is A (4.00), 87 to 92 is A- (3.67), 82 to 86 is B+ (3.33), 77 to 81 is B (3.00), 72 to 76 is B- (2.67), 68 to 71 is C+ (2.33), 64 to 67 is C (2.00) and 60 to 63 is C- (1.67). Below 60 is a fail, so the pass mark is 60%, which is higher than at most universities. The table is similar to IBA Karachi's but is a separate institution's rule.",
          "GPA is the sum of credit hours times grade points divided by the semester's credit hours, and CGPA is the same over all courses and semesters. An F counts in your GPA until you pass that course.",
        ],
        table: {
          caption: "Sukkur IBA marks, grades and grade points",
          head: ["Marks", "Grade", "Grade points"],
          rows: [["93 to 100", "A", "4.00"], ["87 to 92", "A-", "3.67"], ["82 to 86", "B+", "3.33"], ["77 to 81", "B", "3.00"], ["72 to 76", "B-", "2.67"], ["68 to 71", "C+", "2.33"], ["64 to 67", "C", "2.00"], ["60 to 63", "C-", "1.67"], ["Below 60", "F", "0.00"]],
        },
        source: { label: "Sukkur IBA University Examinations Regulations 2024, clause 4.1 (archived copy of the official PDF), checked December 2026", href: "https://web.archive.org/web/2025id_/https://iba-suk.edu.pk/Content/pdf/student-resources/ExaminationsRegulations%202024.pdf" },
      },
      {
        id: "sukkur-rules",
        heading: "Sukkur IBA minimum CGPA, probation and medal rules",
        paragraphs: [
          "You need a CGPA of at least 2.2 and every prescribed course passed to graduate. Only two probations are allowed: a CGPA from 2.0 to 2.19 must be improved the next semester, or you go on a second and last probation. You can improve only C+, C and C- grades within 30 days of results, and the higher grade counts. More than 25% absence means an automatic F.",
          "Three merit positions per programme get Gold, Silver and Bronze medals, with a CGPA of at least 3.5, every exam passed in one attempt, graduating with the admitted batch and no disciplinary action. You can withdraw from one course a semester if your CGPA is above 2.40, and two if it is 2.40 or below.",
        ],
        links: [{ label: "Check what GPA you need", href: "/target-gpa-calculator" }],
        source: { label: "Sukkur IBA University Examinations Regulations 2024, clauses 3.5, 4.2, 4.3 and 5, checked December 2026. The probation clause is loosely worded and a dismissal number is not stated.", href: "https://web.archive.org/web/2025id_/https://iba-suk.edu.pk/Content/pdf/student-resources/ExaminationsRegulations%202024.pdf" },
      },
    ],
    extraFaq: [
      { question: "What is the grading scale at Sukkur IBA?", answer: "A is 93 to 100 (4.00), A- 87 to 92 (3.67), B+ 82 to 86 (3.33), B 77 to 81 (3.00), B- 72 to 76 (2.67), C+ 68 to 71 (2.33), C 64 to 67 (2.00), C- 60 to 63 (1.67) and below 60 is a fail." },
      { question: "What is the minimum CGPA to graduate from Sukkur IBA?", answer: "2.2, with all prescribed courses passed." },
      { question: "What is the pass mark at Sukkur IBA?", answer: "60%, which is a C- worth 1.67." },
      { question: "Can you retake a course at Sukkur IBA?", answer: "You can improve C+, C and C- grades within 30 days of results, and the higher grade counts. A failed course's F is dropped from your GPA once you pass it." },
    ],
  },

  // ITU Semester Regulations (October 2025).
  "lahore/itu-lahore": {
    h1: "ITU GPA Calculator & CGPA Calculator (Information Technology University)",
    heroDescription:
      "Free ITU Lahore GPA calculator and CGPA calculator using the official marks table: 85+ is 4.00, 50 to 56 is D (1.00). Graduation needs CGPA 2.00.",
    metaTitle: "ITU Lahore GPA Calculator & CGPA Calculator",
    metaDescriptions: [
      "Free ITU Lahore GPA and CGPA calculator with the official marks table: A+/A 4.00, A- 3.67, D 1.00. Minimum CGPA 2.00, probation, Honor List 3.5 and gold medal rules.",
      "Free ITU Lahore GPA and CGPA calculator with the official marks table: A+/A 4.00, A- 3.67, D 1.00. Minimum CGPA 2.00, probation, Honor List 3.5.",
      "Free ITU Lahore GPA and CGPA calculator with the official marks table (85+ = 4.00).",
      "Free ITU GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "A-" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 3, grade: "B" },
      { creditHours: 2, grade: "C+" },
    ],
    secondSemester: { gpa: 3.1, creditHours: 17 },
    sections: [
      {
        id: "itu-table",
        heading: "ITU marks, grades and grade points",
        paragraphs: [
          "ITU's Semester Regulations (updated October 2025) give a marks range for each grade: 90 to 100 is A+ and 85 to 89.99 is A, both 4.00, then A- 81.5 to 84.99 (3.67), B+ 78 to 81.49 (3.33), B 74.5 to 77.99 (3.00), B- 71 to 74.49 (2.67), C+ 67.5 to 70.99 (2.33), C 64 to 67.49 (2.00), C- 60.5 to 63.99 (1.67), D+ 57 to 60.49 (1.33) and D 50 to 56.99 (1.00). Below 50 is F. The PDF's letters did not extract cleanly, so the letter-to-range pairing follows the row order and matches the points on ITU's grading page.",
          "The lowest passing grade for a BS is D at 50%. Grading may use a curve (mean plus or minus standard deviation) under HEC guidelines. SGPA is the sum of grade points times credits divided by the semester's credits, and CGPA is the same across all semesters.",
        ],
        table: {
          caption: "ITU marks, grades and grade points",
          head: ["Marks", "Grade", "Grade points"],
          rows: [["90 to 100", "A+", "4.00"], ["85 to 89.99", "A", "4.00"], ["81.5 to 84.99", "A-", "3.67"], ["78 to 81.49", "B+", "3.33"], ["74.5 to 77.99", "B", "3.00"], ["71 to 74.49", "B-", "2.67"], ["67.5 to 70.99", "C+", "2.33"], ["64 to 67.49", "C", "2.00"], ["60.5 to 63.99", "C-", "1.67"], ["57 to 60.49", "D+", "1.33"], ["50 to 56.99", "D", "1.00"], ["Below 50", "F", "0.00"]],
        },
        source: { label: "ITU Semester Regulations (updated in the 30th Academic Council, October 2025), section 11.2, and the ITU Grading Policy page, checked December 2026", href: "https://itu.edu.pk/wp-content/uploads/2025/10/ITU-Semester-Regulations-updated-in-30th-ACM.pdf" },
      },
      {
        id: "itu-rules",
        heading: "ITU probation, repeat and Honor List rules",
        paragraphs: [
          "You need a CGPA of 2.00 to graduate with a BS. From the second year a CGPA below 2.00 puts you on probation, and your admission is revoked below 1.00 in year 1 or below 1.50 from year 2. After two warnings a third probation removes your name from the rolls. There are no supplementary exams, so a failed course must be repeated.",
          "Up to 6 undergraduate courses can be repeated with the Chairperson's approval, and an F in a major or mandatory course must be repeated. The regulations conflict on which grade counts, saying the most recent in one clause and the higher in another, so confirm with the Controller of Examinations. The Honor List needs a semester GPA of 3.5 on the full workload, and the gold medal needs the program's highest CGPA, at least 3.5, with no repeat or freeze.",
        ],
        links: [{ label: "Check what GPA you need", href: "/target-gpa-calculator" }],
        source: { label: "ITU Semester Regulations (October 2025), sections 6, 7, 9, 20 and 21, checked December 2026", href: "https://itu.edu.pk/wp-content/uploads/2025/10/ITU-Semester-Regulations-updated-in-30th-ACM.pdf" },
      },
    ],
    extraFaq: [
      { question: "What is the grading system at ITU Lahore?", answer: "90 to 100 is A+ and 85 to 89.99 is A (both 4.00), then A- 3.67, B+ 3.33, B 3.00, B- 2.67, C+ 2.33, C 2.00, C- 1.67, D+ 1.33, D 1.00 (50 to 56.99) and F below 50." },
      { question: "What is the minimum CGPA to graduate from ITU?", answer: "2.00 for undergraduates and 2.50 for graduate programmes." },
      { question: "What is the ITU probation rule?", answer: "A CGPA below 2.00 from the second year means probation. Admission is revoked below 1.00 in year 1 or below 1.50 from year 2." },
      { question: "What GPA is needed for the ITU Honor List?", answer: "A semester GPA of 3.5 or more on the full prescribed workload." },
    ],
  },

  // BNU Examination Regulations 2023-24.
  "lahore/bnu-lahore": {
    h1: "BNU GPA Calculator & CGPA Calculator (Beaconhouse National University)",
    heroDescription:
      "Free BNU GPA calculator and CGPA calculator using the absolute marks table: 85+ is A (4.00), 50 to 57 is D (1.00). Most BNU courses are graded relatively.",
    metaTitle: "BNU GPA Calculator & CGPA Calculator",
    metaDescriptions: [
      "Free BNU Lahore GPA and CGPA calculator: A 4.00, A- 3.67, B+ 3.33, D 1.00. Relative grading, minimum CGPA 2.00, Dean's Honor List 3.50 and gold medal rules.",
      "Free BNU Lahore GPA and CGPA calculator: A 4.00, A- 3.67, B+ 3.33, D 1.00. Relative grading, minimum CGPA 2.00, Dean's Honor List 3.50 and gold.",
      "Free BNU Lahore GPA and CGPA calculator: A = 4.00, A- = 3.67, D = 1.00.",
      "Free BNU GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "A-" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 3, grade: "B" },
      { creditHours: 3, grade: "B-" },
    ],
    secondSemester: { gpa: 3.2, creditHours: 18 },
    sections: [
      {
        id: "bnu-table",
        heading: "BNU grading: relative grades and the marks table",
        paragraphs: [
          "BNU's Examination Regulations 2023-24 grade most courses relatively, based on your marks and your position in the class. The marks table applies to projects, internships, thesis and courses with 20 or fewer students: 85 to 100 is A (4.00), 81.5 to 84.99 is A- (3.67), 78 to 81.49 is B+ (3.33), 74.5 to 77.99 is B (3.00), 71 to 74.49 is B- (2.67), 67 to 70.99 is C+ (2.33), 64 to 67.49 is C (2.00), 60.5 to 63.99 is C- (1.67), 57 to 60.49 is D+ (1.33) and 50 to 56.99 is D (1.00). Below 50 is F, and there is no A+.",
          "GPA is the sum of credit hours times grade points divided by the credit hours of the courses you were enrolled in. I, W and W* carry no value and are left out. An incomplete must be resolved within 4 weeks or it becomes an F.",
        ],
        table: {
          caption: "BNU absolute-scale marks, grades and grade points",
          head: ["Marks", "Grade", "Grade points"],
          rows: [["85 to 100", "A", "4.00"], ["81.5 to 84.99", "A-", "3.67"], ["78 to 81.49", "B+", "3.33"], ["74.5 to 77.99", "B", "3.00"], ["71 to 74.49", "B-", "2.67"], ["67 to 70.99", "C+", "2.33"], ["64 to 67.49", "C", "2.00"], ["60.5 to 63.99", "C-", "1.67"], ["57 to 60.49", "D+", "1.33"], ["50 to 56.99", "D", "1.00"], ["Below 50", "F", "0.00"]],
        },
        source: { label: "BNU Examination Regulations 2023-24, section 5, checked December 2026", href: "https://bnu.edu.pk/portals/Examination-Rules-&-Regulations-2023-24-Updated.pdf" },
      },
      {
        id: "bnu-rules",
        heading: "BNU probation, repeat and honours rules",
        paragraphs: [
          "You need a CGPA of 2.00 to graduate, and below 2.00 you are on academic probation. Your name is removed from the rolls after 2 consecutive probations in the first year, or 3 consecutive in later years. You can repeat a course graded C- or lower once, up to 18 credit hours over the degree, and the new grade replaces the old one.",
          "The Dean's Honor List needs a semester GPA of 3.50 on the full workload with no I grade. The gold medal goes to the highest CGPA in a programme with at least 10 graduates, with a CGPA of at least 3.80 if the cohort average is 3.25 or above and 3.65 otherwise, and no F or repeated course.",
        ],
        links: [{ label: "Check what GPA you need", href: "/target-gpa-calculator" }],
        source: { label: "BNU Examination Regulations 2023-24, sections 4, 7, 8, 11 and 12, checked December 2026. Later changes were not checked.", href: "https://bnu.edu.pk/portals/Examination-Rules-&-Regulations-2023-24-Updated.pdf" },
      },
    ],
    extraFaq: [
      { question: "What is the grading system at BNU?", answer: "BNU grades relatively in most courses. On the absolute scale, 85+ is A (4.00), A- 3.67, B+ 3.33, B 3.00, B- 2.67, C+ 2.33, C 2.00, C- 1.67, D+ 1.33, D 1.00 and F below 50. There is no A+." },
      { question: "What is the minimum CGPA to graduate from BNU?", answer: "2.00 for undergraduate degrees." },
      { question: "What GPA is needed for the BNU Dean's Honor List?", answer: "3.50 in a semester, with the full prescribed workload and no incomplete grade." },
      { question: "Does the repeat grade replace the old grade at BNU?", answer: "Yes. The repeat grade replaces the original in your GPA, and you can repeat a course graded C- or lower once." },
    ],
  },

  // AUP Examinations Regulations 2018 onwards and Admission Rules 2021 onwards.
  "peshawar/agriculture-university-peshawar": {
    h1: "AUP GPA Calculator & CGPA Calculator (University of Agriculture Peshawar)",
    heroDescription:
      "Free AUP GPA calculator and CGPA calculator using the official marks table: 90+ is A+ (4.00), 80 to 89 is A (3.67), 50 to 55 is C (2.00). Pass mark 50%.",
    metaTitle: "AUP GPA Calculator & CGPA Calculator (Peshawar)",
    metaDescriptions: [
      "Free AUP Peshawar GPA and CGPA calculator with the official marks table: 90+ = A+ 4.00, 80-89 = A 3.67, 50-55 = C 2.00. Pass mark 50%, promotion and gold medal rules.",
      "Free AUP Peshawar GPA and CGPA calculator with the official marks table: 90+ = A+ 4.00, 80-89 = A 3.67, 50-55 = C 2.00.",
      "Free AUP Peshawar GPA and CGPA calculator with the official marks table (90+ = 4.00).",
      "Free AUP GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A+" },
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 3, grade: "B" },
      { creditHours: 2, grade: "C+" },
    ],
    secondSemester: { gpa: 3.1, creditHours: 17 },
    sections: [
      {
        id: "aup-table",
        heading: "AUP marks, grades and grade points",
        paragraphs: [
          "The University of Agriculture Peshawar's Examinations Regulations (2018 onwards) give a marks range for each grade: 90 to 100 is A+ (4.00), 80 to 89 is A (3.67), 70 to 79 is B+ (3.33), 65 to 69 is B (3.00), 56 to 64 is C+ (2.50) and 50 to 55 is C (2.00). Below 50 is F. There are no minus grades and no D.",
          "You must pass at least 50% in theory and at least 50% in practical, each separately. With a practical component the marks are 30% practical, 30% mid and 40% final, and without one they are 30% mid and 70% final. You need 75% attendance in each subject to sit the exam. The regulations don't write out the GPA formula, so the calculator uses the standard credit-weighted average.",
        ],
        table: {
          caption: "AUP marks, grades and grade points",
          head: ["Marks", "Grade", "Grade points"],
          rows: [["90 to 100", "A+", "4.00"], ["80 to 89", "A", "3.67"], ["70 to 79", "B+", "3.33"], ["65 to 69", "B", "3.00"], ["56 to 64", "C+", "2.50"], ["50 to 55", "C", "2.00"], ["Below 50", "F", "0.00"]],
        },
        source: { label: "AUP Examinations Rules & Regulations 2018 onwards, clause 14, and Admission Rules 2021 onwards, clause 45, checked December 2026", href: "https://aup.edu.pk/downloads/rules-regulations/Examinations%20Rules%20%26%20Regulations%202018%20onwards.pdf" },
      },
      {
        id: "aup-rules",
        heading: "AUP promotion, repeat and gold medal rules",
        paragraphs: [
          "A semester GPA below 2.0 means you are not promoted and your enrolment can be cancelled, with readmission in the next year's class. By the end of semester 2 you need a GPA of 2.0 and 50% of subjects passed, and by the end of semester 4 you need 2.0 and 70% of the semester's subjects.",
          "A failed course is repeated in all components with the next session (Rs 1,000 per subject). If your CGPA is below 2.50 you get one chance to repeat three subjects graded C to lift it to 2.50. The documents don't state a minimum graduation CGPA or which grade counts after a repeat. The Gold Medal needs first-attempt passes in every course, the highest GPA and a CGPA of at least 3.5. A degree takes 4 years and at most 6.",
        ],
        links: [{ label: "Check what GPA you need", href: "/target-gpa-calculator" }],
        source: { label: "AUP Examinations Rules & Regulations 2018 onwards (clauses 13, 16, 17) and Admission Rules 2021 onwards (clauses 30 to 35), checked December 2026", href: "https://www.aup.edu.pk/downloads/rules-regulations/Admission%20Rules%20%26%20Reglations%20Finalized%202021%20onwards.docx" },
      },
    ],
    extraFaq: [
      { question: "What is the grading system at AUP Peshawar?", answer: "90 to 100 is A+ (4.00), 80 to 89 is A (3.67), 70 to 79 is B+ (3.33), 65 to 69 is B (3.00), 56 to 64 is C+ (2.50), 50 to 55 is C (2.00) and below 50 is F." },
      { question: "What is the pass mark at AUP Peshawar?", answer: "50% in theory and 50% in practical, each separately." },
      { question: "What GPA do you need to be promoted at AUP?", answer: "A semester GPA of at least 2.0, plus 50% of subjects passed by the end of semester 2 and 70% by the end of semester 4." },
      { question: "What CGPA is needed for the AUP gold medal?", answer: "At least 3.5, with first-attempt passes in every course and the highest GPA." },
    ],
  },

  // CUST Undergraduate Regulations 2024-25 (v1.8); relative grading.
  "islamabad/cust-islamabad": {
    h1: "CUST GPA Calculator & CGPA Calculator (Capital University of Science and Technology)",
    heroDescription:
      "Free CUST GPA calculator and CGPA calculator: A is 4.00, A- 3.67, B+ 3.33, D 1.00. CUST grades relatively, so pick your letter grade, then check the warning and improvement rules.",
    metaTitle: "CUST GPA Calculator & CGPA Calculator (Islamabad)",
    metaDescriptions: [
      "Free CUST Islamabad GPA and CGPA calculator: A 4.00, A- 3.67, B+ 3.33, D 1.00. Relative grading, warning below 2.00, 6-course improvement limit and medal rules.",
      "Free CUST Islamabad GPA and CGPA calculator: A 4.00, A- 3.67, B+ 3.33, D 1.00. Relative grading, warning below 2.00, 6-course improvement limit.",
      "Free CUST Islamabad GPA and CGPA calculator: A = 4.00, D = 1.00, relative grading.",
      "Free CUST GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 3, grade: "B" },
      { creditHours: 3, grade: "A-" },
      { creditHours: 1, grade: "A" },
    ],
    secondSemester: { gpa: 3.2, creditHours: 17 },
    sections: [
      {
        id: "cust-grading",
        heading: "How CUST grades work",
        paragraphs: [
          "CUST's Undergraduate Regulations (2024-25, version 1.8) grade courses relatively, so there is no fixed marks-to-letter table. The grade points are A 4.00, A- 3.67, B+ 3.33, B 3.00, B- 2.67, C+ 2.33, C 2.00, C- 1.67, D+ 1.33, D 1.00 and F 0.00, and D is described as poor but passing. The calculator takes your letter grade, not your marks.",
          "Course marks are built from a midterm (20%), assignments, quizzes and projects (30 to 40%) and a final exam (40 to 50%). GPA is the sum of grade points times credit hours divided by the credit hours attempted in the semester, and CGPA is the same across the programme. You need 75% attendance to sit the final, with no relaxation.",
        ],
        table: {
          caption: "CUST grade points",
          head: ["Grade", "Grade points"],
          rows: [["A", "4.00"], ["A-", "3.67"], ["B+", "3.33"], ["B", "3.00"], ["B-", "2.67"], ["C+", "2.33"], ["C", "2.00"], ["C-", "1.67"], ["D+", "1.33"], ["D", "1.00"], ["F", "0.00"]],
        },
        source: { label: "CUST Regulations 2024-2025 (Version 1.8), Chapter 1 Undergraduate Regulations, clause 15 (archived copy of the official PDF), checked December 2026. Newer 2026 versions could not be opened.", href: "https://cust.edu.pk/wp-content/uploads/2024/11/Regulations.pdf" },
      },
      {
        id: "cust-rules",
        heading: "CUST warning, improvement and medal rules",
        paragraphs: [
          "A CGPA below 2.00 when results are declared puts you on warning, two consecutive warnings lead to probation for the next semester, and if your CGPA is still below 2.00 at its end you cease to continue. You need a CGPA of 2.00 to graduate, within 4 years minimum and 7 years maximum. A normal load is 15 to 18 credit hours, up to 21.",
          "You must repeat an F course. You can improve a maximum of 6 courses within the normal degree duration, both grades show on the transcript and the better grade counts. Gold, Silver and Bronze medals go to the top 3 of each batch with a CGPA of at least 3.50, no F, completion in normal duration, no transferred credits and a clean disciplinary record.",
        ],
        links: [{ label: "Check what GPA you need", href: "/target-gpa-calculator" }],
        source: { label: "CUST Regulations 2024-2025 (Version 1.8), clauses 8, 11, 18, 19 and 20, checked December 2026", href: "https://cust.edu.pk/wp-content/uploads/2024/11/Regulations.pdf" },
      },
    ],
    extraFaq: [
      { question: "What is the grading system at CUST?", answer: "CUST grades relatively. The grade points are A 4.00, A- 3.67, B+ 3.33, B 3.00, B- 2.67, C+ 2.33, C 2.00, C- 1.67, D+ 1.33, D 1.00 and F 0.00. No fixed marks table is published." },
      { question: "What is the minimum CGPA to graduate from CUST?", answer: "2.00 out of 4.00 for undergraduate degrees." },
      { question: "What happens if your CGPA is below 2.00 at CUST?", answer: "You get a warning. Two consecutive warnings lead to probation for one semester, and if your CGPA is still below 2.00 you are dismissed." },
      { question: "Can you improve your CGPA at CUST?", answer: "Yes, up to 6 courses within the normal degree duration. Both grades appear on the transcript and the better grade counts." },
    ],
  },

  // Islamia College Peshawar BS Regulations 2019 and Fall 2021 amendments; per-mark scale.
  "peshawar/islamia-college-peshawar": {
    h1: "Islamia College Peshawar GPA Calculator & CGPA Calculator (ICP)",
    heroDescription:
      "Free Islamia College University Peshawar GPA calculator and CGPA calculator using ICP's per-mark scale: 85+ is 4.0, 80 is 3.5, 70 is 2.8, 60 is 2.3, 50 is 1.7. Pass mark 50.",
    metaTitle: "Islamia College Peshawar GPA & CGPA Calculator",
    metaDescriptions: [
      "Free Islamia College Peshawar GPA and CGPA calculator with ICP's per-mark scale: 85+ = 4.0, 80 = 3.5, 70 = 2.8, 50 = 1.7. Pass mark 50, minimum CGPA 2.00, probation rules.",
      "Free Islamia College Peshawar GPA and CGPA calculator with ICP's per-mark scale: 85+ = 4.0, 80 = 3.5, 70 = 2.8, 50 = 1.7.",
      "Free Islamia College Peshawar GPA and CGPA calculator with ICP's per-mark scale (85+ = 4.0, 50 = 1.7).",
      "Free Islamia College Peshawar GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "B+" },
      { creditHours: 3, grade: "B" },
      { creditHours: 3, grade: "C+" },
      { creditHours: 2, grade: "A" },
    ],
    secondSemester: { gpa: 2.9, creditHours: 17 },
    sections: [
      {
        id: "icp-scale",
        heading: "Islamia College Peshawar marks to GPA",
        paragraphs: [
          "ICP's BS Regulations (2019, amended from Fall 2021) use absolute marking with a pass mark of 50 out of 100, and each mark has its own course GPA to one decimal. 85 and above is 4.0, 84 is 3.9, 80 is 3.5, 78 is 3.3, 75 is 3.0, 72 to 74 is 2.9, 70 to 71 is 2.8, 65 is 2.5, 62 to 64 is 2.4, 60 to 61 is 2.3, 55 is 2.0, 53 to 54 is 1.9 and 50 is 1.7. Below 50 is a fail. The regulations also list nine letter bands, but the letter column is illegible in the scan, so the calculator uses its own labels for the point bands.",
          "SGPA and CGPA are shown to two decimals without rounding up, and a subject GPA to one decimal. The regulations give a credit-weighted average only by implication, so the calculator uses the standard credit-weighted formula. The calculator uses the lowest point of each band, so for an exact result use the grade point from the table.",
        ],
        table: {
          caption: "Islamia College Peshawar marks and course GPA",
          head: ["Marks", "Course GPA"],
          rows: [["85 and above", "4.0"], ["80", "3.5"], ["75", "3.0"], ["72 to 74", "2.9"], ["70 to 71", "2.8"], ["65", "2.5"], ["60 to 61", "2.3"], ["55", "2.0"], ["50", "1.7"], ["Below 50", "0 (fail)"]],
        },
        source: { label: "Islamia College Peshawar Admission, Registration & Examination Regulations for BS & Equivalent Programs 2019, section 6.5.2 (scanned PDF read visually), checked December 2026", href: "https://icp.edu.pk/exams/upload/1762749914692794518CamScanner%2009-28-2021%2009.57.pdf" },
      },
      {
        id: "icp-rules",
        heading: "ICP minimum CGPA, probation and repeat rules",
        paragraphs: [
          "You need a CGPA of at least 2.00 and 133 credit hours for a BS. From Fall 2021 you are promoted if your CGPA is 1.00 or above, and dropped if it falls below 1.00. A CGPA from 1.00 to below 2.00 is first probation, and a second time without reaching 2.00 is a second probation warning. A BS allows 3 probations, and the fourth means you are dropped. A dropped student with a CGPA of 2.00 and 60 credit hours passed up to semester 4 can get an Associate Degree. You need 75% attendance to sit exams.",
          "A repeated course's new grade replaces the old one. You can improve only courses with a GPA below 3.0, and not if your CGPA is already 3.00 or above. You can improve any 4 subjects up to 2 years after finishing the degree. More than 6 repeat courses means you are dropped. Summer semester is only for failed papers, up to 3 courses. Medals go on CGPA and need first-attempt passes in every course with no repeat or improvement.",
        ],
        links: [{ label: "Check what GPA you need", href: "/target-gpa-calculator" }],
        source: { label: "Islamia College Peshawar BS Regulations 2019 (sections 6.4, 6.8, 6.10) and the Amendments applying from Fall 2021, checked December 2026", href: "https://icp.edu.pk/exams/upload/1762750274724390182ammendment_semester_regualitons2019.pdf" },
      },
    ],
    extraFaq: [
      { question: "What is the pass mark at Islamia College Peshawar?", answer: "50 out of 100 per course. Below 50 is a fail." },
      { question: "What GPA is 80 or 70 marks at Islamia College Peshawar?", answer: "80 marks is 3.5 and 70 marks is 2.8. 85 and above is 4.0, 60 is 2.3 and 50 is 1.7." },
      { question: "What is the minimum CGPA for a BS at Islamia College Peshawar?", answer: "2.00, with 133 credit hours." },
      { question: "Can you improve a grade at Islamia College Peshawar?", answer: "Yes, only for courses with a GPA below 3.0 and not if your CGPA is 3.00 or more. The new grade replaces the old one, and you can improve 4 subjects up to 2 years after the degree." },
    ],
  },

  // "uaf gpa calculator" 4,400/mo (Semrush, KD 6), site not ranking before this page.
  "faisalabad/university-of-agriculture-faisalabad": {
    h1: "UAF GPA Calculator & CGPA Calculator (University of Agriculture Faisalabad)",
    heroDescription:
      "Free UAF GPA calculator and CGPA calculator. UAF grades A to F and its quality points rise with your marks, so see the quality point table and the formula below.",
    metaTitle: "UAF GPA Calculator & CGPA Calculator (Quality Point Table)",
    metaDescriptions: [
      "Free UAF GPA and CGPA calculator with the UAF quality point table: 80% is 4.0, 65% is 3.0, 50% is 2.0, 40% is 1.0. Includes the CGPA formula.",
      "Free UAF GPA and CGPA calculator with the UAF quality point table (80% = 4.0, 65% = 3.0, 50% = 2.0, 40% = 1.0).",
      "Free UAF GPA calculator and CGPA calculator.",
    ],
    exampleCourses: [
      { creditHours: 3, grade: "A" },
      { creditHours: 3, grade: "B" },
      { creditHours: 3, grade: "B" },
      { creditHours: 2, grade: "A" },
      { creditHours: 1, grade: "C" },
    ],
    secondSemester: { gpa: 3.2, creditHours: 17 },
    sections: [
      {
        id: "uaf-quality-points",
        heading: "UAF quality point table",
        paragraphs: [
          "UAF uses five grades with no plus or minus: A is 80% and above, B is 65 to 79, C is 50 to 64, D is 40 to 49 and F is below 40. The pass mark is 40%.",
          "The grade points inside a band are not flat. They rise with your marks: 40% is worth 1.0 per credit hour, 50% is 2.0, 65% is 3.0 and 80% or more is 4.0, with a straight line in between. A 3-credit course is marked out of 60, since UAF courses carry 20 marks per credit hour.",
        ],
        table: {
          caption: "UAF marks percentage and quality points",
          head: ["Marks", "Points per credit hour", "Quality points, 3 credit course"],
          rows: [["40%","1.00","3.00"],["45%","1.50","4.50"],["50%","2.00","6.00"],["55%","2.33","7.00"],["60%","2.67","8.00"],["65%","3.00","9.00"],["70%","3.33","10.00"],["75%","3.67","11.00"],["80%","4.00","12.00"],["90%","4.00","12.00"],["100%","4.00","12.00"]],
        },
        source: {"label":"UAF quality point method as published by UVAS (labelled 'Followed by University of Agriculture, Faisalabad') and UAF CGPA calculators, December 2026","href":"https://uvas.edu.pk/academics/examination/rules-regulations/lists/2.htm"},
      },
      {
        id: "uaf-cgpa-formula",
        heading: "UAF GPA and CGPA formula",
        paragraphs: [
          "GPA is the total quality points divided by the total credit hours, and CGPA is the same across all semesters. Example: 75% in a 3 credit course is 3.67 points per credit hour, so 11.00 quality points. If you pass with 52% in a 2 credit course, that is 2.13 points per credit hour, so 4.27 quality points; together that is 15.27 over 5 credit hours, a GPA of 3.05.",
          "The calculator above works from letter bands, so it uses the lowest point value of each band (A 4.0, B 3.0, C 2.0, D 1.0). If your marks are above the band floor, add the extra points from the table to get your exact figure. Always check your own prospectus or result card.",
        ],
        links: [{ label: "Check what GPA you need", href: "/target-gpa-calculator" }],
        source: {"label":"UAF quality point method as published by UVAS (labelled 'Followed by University of Agriculture, Faisalabad') and UAF CGPA calculators, December 2026","href":"https://uvas.edu.pk/academics/examination/rules-regulations/lists/2.htm"},
      },
    ],
    extraFaq: [
      { question: "What is the UAF quality point table?", answer: "UAF gives 1.0 quality point per credit hour at 40%, 2.0 at 50%, 3.0 at 65% and 4.0 at 80% and above, rising in a straight line between those marks. The page shows the full table." },
      { question: "How do I calculate my UAF CGPA?", answer: "Add the quality points of all your courses and divide by the total credit hours. Do the same across all semesters for the CGPA." },
      { question: "What is the pass mark at UAF?", answer: "40% (grade D). Below 40% is an F." },
      { question: "Does UAF have A+ or minus grades?", answer: "No. UAF grades are A, B, C, D and F, and the points inside each band depend on your marks." },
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
      "Free UOL GPA calculator and CGPA calculator for the University of Lahore: 85+ is an A, A- is 3.75, B+ is 3.50. Marks table and CGPA repeat rules included.",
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
    sections: [
      {
        "id": "uol-marks-table",
        "heading": "UOL marks to grade table",
        "paragraphs": [
          "The University of Lahore grades on absolute marks. Note that the A- is worth 3.75 here, not the 3.67 used by many other universities, and B+ is 3.50."
        ],
        "table": {
          "caption": "UOL marks, grades and points",
          "head": [
            "Marks",
            "Grade",
            "Points"
          ],
          "rows": [
            [
              "85 and above",
              "A",
              "4.00"
            ],
            [
              "80 to under 85",
              "A-",
              "3.75"
            ],
            [
              "75 to under 80",
              "B+",
              "3.50"
            ],
            [
              "70 to under 75",
              "B",
              "3.00"
            ],
            [
              "65 to under 70",
              "C+",
              "2.50"
            ],
            [
              "60 to under 65",
              "C",
              "2.00"
            ],
            [
              "55 to under 60",
              "D+",
              "1.50"
            ],
            [
              "50 to under 55",
              "D",
              "1.00"
            ],
            [
              "Under 50",
              "F",
              "0.00"
            ]
          ]
        },
        "source": {
          "label": "University of Lahore Grading Policy and Semester Management Regulations 2020-21 (uol.edu.pk)",
          "href": "https://lbs.uol.edu.pk/downloads/policies/g/Grading%20Policy.pdf"
        }
      },
      {
        "id": "uol-cgpa-rules",
        "heading": "UOL CGPA rules",
        "paragraphs": [
          "SGPA and CGPA are the sum of credit hours × grade points divided by the total credit hours. D (50%) is the lowest passing grade. The minimum CGPA to complete a BS degree is 2.00.",
          "An F must be repeated and stays on the transcript. Undergraduates may repeat courses graded below C (fewer than six in an eight-semester degree), and only the better grade counts in the CGPA. An I grade does not enter the GPA and turns into F if it is not cleared; W has no effect on CGPA."
        ],
        "source": {
          "label": "University of Lahore Semester Management Regulations v2.0 (qec.uol.edu.pk)",
          "href": "https://qec.uol.edu.pk/downloads/policies/UOL-Semester-Management-Regulations.pdf"
        }
      }
    ],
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
      {
        "question": "How many marks do I need for an A at UOL?",
        "answer": "85 or above is an A (4.00) in the UOL grading policy. 80 to under 85 is an A- worth 3.75, and 75 to under 80 is a B+ worth 3.50."
      },
      {
        "question": "Does a repeated course replace the old grade at UOL?",
        "answer": "For undergraduates repeating a course graded below C, the better grade counts in the CGPA. An F must be repeated and remains visible on the transcript. Students on probation cannot use this route."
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
      "Free IIUI GPA calculator and CGPA calculator: 80+ is an A (4.00), B+ is 3.50. Marks table and probation rules from the IIUI regulations.",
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
    sections: [
      {
        "id": "iiui-marks-table",
        "heading": "IIUI marks, grades and points",
        "paragraphs": [
          "IIUI uses absolute grading with half-point steps (B+ is 3.50, not 3.33) and no minus grades. The minimum pass mark for undergraduates is 50%."
        ],
        "table": {
          "caption": "IIUI undergraduate grading",
          "head": [
            "Marks",
            "Grade",
            "Points"
          ],
          "rows": [
            [
              "80 and above",
              "A",
              "4.00"
            ],
            [
              "75 to 79",
              "B+",
              "3.50"
            ],
            [
              "70 to 74",
              "B",
              "3.00"
            ],
            [
              "65 to 69",
              "C+",
              "2.50"
            ],
            [
              "60 to 64",
              "C",
              "2.00"
            ],
            [
              "55 to 59",
              "D+",
              "1.50"
            ],
            [
              "50 to 54",
              "D",
              "1.00"
            ],
            [
              "Below 50",
              "F",
              "0.00"
            ]
          ]
        },
        "source": {
          "label": "IIUI Undergraduate Academic Regulations, Spring 2024 (iiu.edu.pk), Section 9",
          "href": "https://www.iiu.edu.pk/wp-content/uploads/2025/06/Academic-Regulations-UG-Studies-Spring-2024-03062025.pdf"
        }
      },
      {
        "id": "iiui-cgpa-rules",
        "heading": "IIUI CGPA, probation and repeats",
        "paragraphs": [
          "CGPA is the sum of credit hours × grade points divided by the credit hours attempted. A CGPA between 1.00 and 2.00 means probation, with up to three semesters to recover; below 1.00 the student is ceased. The minimum CGPA for the degree is 2.00, and a student below that in the final semester may repeat up to six courses.",
          "F courses must be repeated and the F stays on the transcript. D and D+ courses may be repeated, up to six in a degree; both grades show, but only the better one counts toward the CGPA and is marked (Imp). Medals and honours need a CGPA of at least 3.80 with no repeat and no W."
        ],
        "source": {
          "label": "IIUI Undergraduate Academic Regulations, Spring 2024 (iiu.edu.pk), Section 9",
          "href": "https://www.iiu.edu.pk/wp-content/uploads/2025/06/Academic-Regulations-UG-Studies-Spring-2024-03062025.pdf"
        }
      }
    ],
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
      {
        "question": "What is the IIUI GPA scale?",
        "answer": "A is 4.00 (80 and above), B+ 3.50, B 3.00, C+ 2.50, C 2.00, D+ 1.50, D 1.00 and F 0.00, using absolute marks bands from the IIUI undergraduate regulations."
      },
      {
        "question": "What CGPA do I need to avoid probation at IIUI?",
        "answer": "A CGPA between 1.00 and 2.00 is probation; you have up to three semesters to bring it back to 2.00. Below 1.00 or failing to recover means the student is ceased."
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
          "The table is Table 1 in section 26 of Makerere University's Academic Policies Manual (Revised Version 2025), checked on 22 November 2026 and cross-checked with the Grading page on mak.ac.ug. The manual gives one table for all courses, so if your programme or school publishes its own grading rules, those take priority. This is an independent project, not a Makerere service.",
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
          "No. This is an independent project. The Makerere grade table comes from the university's Academic Policies Manual (2025) and was checked on 22 November 2026, but you should confirm anything important with your faculty or the Academic Registrar's office.",
      },
    ],
  },
};
