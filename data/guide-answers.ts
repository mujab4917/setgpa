import { routes } from "@/lib/routes";

/** Standalone hub answers. Each link opens the relevant complete guide. */
export const guideAnswers = [
  {
    question: "How do I convert CGPA to percentage?",
    answer: "Use the conversion rule your institution publishes. On a 10-point scale, the CBSE ×9.5 rule makes 8 CGPA equal to 76%. Other institutions use different formulas, so check your marksheet first.",
    href: routes.cgpaToPercentage(),
    guide: "CGPA to percentage",
  },
  {
    question: "What does CGPA stand for?",
    answer: "CGPA means Cumulative Grade Point Average. It combines the results of all your completed semesters, weighted by credit hours. Your university decides whether it is reported out of 4.0, 10 or another scale.",
    href: routes.cgpaFullForm(),
    guide: "CGPA full form and meaning",
  },
  {
    question: "How do I turn semester GPAs into CGPA?",
    answer: "Multiply each semester’s GPA by its credit hours. Add those results, then divide by the total credit hours. A simple average only works when every semester carries the same number of credits.",
    href: routes.sgpaToCgpa(),
    guide: "SGPA to CGPA",
  },
  {
    question: "What is the difference between GPA and CGPA?",
    answer: "In these guides, GPA describes one semester and CGPA describes your degree so far. Some institutions call the semester figure SGPA. Both use grade points and credit hours; the difference is which courses they include.",
    href: routes.gpaVsCgpa(),
    guide: "GPA vs CGPA",
  },
  {
    question: "How do I calculate GPA from my grades?",
    answer: "For each course, multiply its grade points by its credit hours. Add these quality points and divide by the total credits. Use your university’s grade table to find the correct points for each letter grade.",
    href: routes.howToCalculateGpa(),
    guide: "How to calculate GPA and CGPA",
  },
  {
    question: "Can I use ×9.5 with a CGPA out of 4.0?",
    answer: "No. The ×9.5 conversion applies to a 10-point CGPA under that specific rule. For a result out of 4.0, use the conversion your university provides; there is no single percentage formula that works everywhere.",
    href: routes.cgpaToPercentage(),
    guide: "CGPA conversion rules",
  },
];