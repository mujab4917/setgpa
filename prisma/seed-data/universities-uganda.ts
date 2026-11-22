/**
 * UGANDA
 *
 * Kampala. The first universities outside Pakistan.
 *
 * Unlike the Pakistani tables, Ugandan universities grade on a 5.0 scale, so
 * every entry here brings its own `customGrades` and the calculators read the
 * scale from the top grade point (5.0), not from a named pattern.
 */

import type { SeedUniversity } from "./types";

export const ugandaUniversities: SeedUniversity[] = [
  {
    citySlug: "kampala",
    name: "Makerere University",
    shortName: "Makerere University",
    slug: "makerere-university",
    campus: "Main Campus, Kampala",
    website: "https://www.mak.ac.ug",

    // Published by Makerere on its "Grading" page. The marks bands are written
    // the way the university prints them (80 - 89, not 80 - 90), and marks
    // are whole numbers. Note: the page's own grade point list leaves out E and
    // E-, but its marks table includes them, so they are kept here.
    customGrades: [
      { grade: "A+", gradePoint: 5.0, minPercentage: 90, maxPercentage: 100 },
      { grade: "A", gradePoint: 5.0, minPercentage: 80, maxPercentage: 89 },
      { grade: "B+", gradePoint: 4.5, minPercentage: 75, maxPercentage: 79 },
      { grade: "B", gradePoint: 4.0, minPercentage: 70, maxPercentage: 74 },
      { grade: "C+", gradePoint: 3.5, minPercentage: 65, maxPercentage: 69 },
      { grade: "C", gradePoint: 3.0, minPercentage: 60, maxPercentage: 64 },
      { grade: "D+", gradePoint: 2.5, minPercentage: 55, maxPercentage: 59 },
      { grade: "D", gradePoint: 2.0, minPercentage: 50, maxPercentage: 54 },
      { grade: "E", gradePoint: 1.5, minPercentage: 45, maxPercentage: 49 },
      { grade: "E-", gradePoint: 1.0, minPercentage: 40, maxPercentage: 44 },
      { grade: "F", gradePoint: 0.0, minPercentage: 0, maxPercentage: 39 },
    ],
    // D (50 - 54, "Marginal Pass") is the lowest passing grade; E is a marginal fail.
    passGrade: "D",

    verified: true,
    sourceNote:
      "Makerere University grading page (mak.ac.ug/students/grading), read on 22 November 2026",

    established: 1922,
    sector: "Public",
    type: "General",
    notableFor: "Uganda's oldest university, on Makerere Hill in Kampala.",
    summary:
      "Uganda's oldest public university, with its main campus in Kampala. Grades are out of 100 and count on a 5.0 scale.",
    detail:
      "Makerere University is a public university in Kampala, Uganda, founded in 1922. Its main campus is on Makerere Hill. Each course is marked out of 100 and converted to a letter grade and grade points on a 5.0 scale: A+ and A are both worth 5.0, D (50 to 54) is the lowest passing grade, and E and below are fails. Makerere counts courses in credit units. At the end of a degree the cumulative grade point average decides the class: First Class is 4.40 to 5.00, Second Class Upper Division is 3.60 to 4.39 and Second Class Lower Division is 2.80 to 3.59.",
  },
];
