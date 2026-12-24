import type { Metadata } from "next";

import { ArticleLayout } from "@/components/guides/ArticleLayout";
import { GuideLink, GuideNote, GuideSection, GuideTable } from "@/components/guides/GuideParts";
import { MarksLookup } from "@/components/guides/MarksLookup";
import { JsonLd } from "@/components/seo/JsonLd";
import { GRADING_GUIDE, GUIDE_UPDATED } from "@/data/guides";
import { marksNeeded, passMark, spread, tally, type MarksTable } from "@/lib/guides/grading-system";
import { getCheckedMarksTables } from "@/lib/queries/universities";
import { routes } from "@/lib/routes";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/seo/schema";

/**
 * GUIDE -> /guides/grading-system-in-pakistan
 *
 * Targets "grading system in Pakistan universities", "GPA grading system" and
 * "what grade is 80 marks". It compares the grade tables the university pages
 * already use. It deliberately does not target "how to calculate GPA from
 * marks": that subject belongs to /guides/how-to-calculate-gpa.
 */

export const revalidate = 3600;

export const metadata: Metadata = buildPageMetadata({
  title: GRADING_GUIDE.metaTitle,
  description: GRADING_GUIDE.metaDescription,
  path: routes.gradingSystem(),
  type: "article",
  defaultImage: false,
});

const TOC = [
  { id: "lookup", label: "Check your marks" },
  { id: "table", label: "Marks by university" },
  { id: "patterns", label: "Common patterns" },
  { id: "to-gpa", label: "From marks to GPA" },
];

const cell = "px-2 py-3 text-right tabular-nums sm:px-4";
const show = (marks: number | null) => (marks === null ? "-" : `${marks}`);
const many = (count: number) => (count === 1 ? "1 university" : `${count} universities`);

export default async function GradingSystemPage() {
  const tables: MarksTable[] = (await getCheckedMarksTables())
    .map((u) => ({
      label: u.shortName || u.name,
      city: u.city.name,
      citySlug: u.city.slug,
      slug: u.slug,
      scale: u.gpaScale,
      rules: u.gradeRules,
    }))
    // By the name readers see, which is not always the order of the full names.
    .sort((a, b) => a.label.localeCompare(b.label));
  const total = tables.length;

  const forFour = tally(tables.map((t) => marksNeeded(t, t.scale)));
  const forThree = tally(tables.map((t) => marksNeeded(t, 3)));
  const passes = tally(tables.map(passMark));
  const at80 = spread(tables, 80);
  const list = (items: Array<{ value: number; count: number }>) =>
    items.map((i) => `${i.value} marks at ${many(i.count)}`).join(", ");

  const keyPoints = [
    "There is no single grading system in Pakistan. Each university sets its own marks for each grade.",
    ...(at80 ? [`The same 80 marks is worth ${at80.low.toFixed(2)} to ${at80.high.toFixed(2)} grade points, depending on the university.`] : []),
    ...(forFour[0] ? [`The most common start of the top grade point (4.00) is ${forFour[0].value} marks, at ${forFour[0].count} of ${total} universities.`] : []),
    ...(passes[0] ? [`The most common pass mark is ${passes[0].value}, at ${passes[0].count} of ${total} universities.`] : []),
  ];

  const faq = [
    {
      question: "What is the grading system in Pakistan universities?",
      answer:
        "Most Pakistani universities give a letter grade to each course, turn it into grade points out of 4.00 and average those points by credit hours to get the GPA. The marks needed for each grade are set by each university, not by one national table.",
    },
    ...(forThree.length
      ? [
          {
            question: "How many marks are needed for a 3.00 GPA?",
            answer: `It depends on the university. In the ${total} tables compared here, 3.00 grade points or more starts at ${list(forThree.slice(0, 4))}. Check your own university in the table above.`,
          },
        ]
      : []),
    ...(passes.length
      ? [
          {
            question: "What are the passing marks in university?",
            answer: `In the ${total} tables compared here, the pass mark is ${list(passes)}. Some programmes, especially postgraduate ones, set a higher pass mark, so read your own regulations.`,
          },
        ]
      : []),
    {
      question: "Does relative grading use these marks?",
      answer:
        "No. With relative grading your grade depends on how the class performed, so there are no fixed marks for each grade. Your course outline or teacher will say which method is used.",
    },
  ];

  return (
    <>
      <JsonLd
        data={articleJsonLd({
          headline: GRADING_GUIDE.title,
          description: GRADING_GUIDE.metaDescription,
          path: routes.gradingSystem(),
          datePublished: GRADING_GUIDE.published,
          dateModified: GUIDE_UPDATED,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: routes.home() },
          { name: "Guides", path: routes.guides() },
          { name: "Grading system in Pakistan", path: routes.gradingSystem() },
        ])}
      />

      <ArticleLayout
        title={GRADING_GUIDE.title}
        intro={GRADING_GUIDE.intro}
        category="Basics"
        readingMinutes={GRADING_GUIDE.readingMinutes}
        updated={GUIDE_UPDATED}
        cover={GRADING_GUIDE.cover}
        breadcrumbs={[
          { label: "Home", href: routes.home() },
          { label: "Guides", href: routes.guides() },
          { label: "Grading system in Pakistan", href: routes.gradingSystem() },
        ]}
        keyPoints={keyPoints}
        toc={TOC}
        faq={faq}
        related={[routes.howToCalculateGpa(), routes.guide("cgpa-meaning"), routes.cgpaToPercentage()]}
      >
        <GuideSection id="lookup" title="What grade are your marks?">
          <p>
            Type your marks to see the letter grade and grade points at {total} universities. Each name opens that
            university&rsquo;s GPA calculator, which uses the same table.
          </p>
          <MarksLookup tables={tables} />
        </GuideSection>

        <GuideSection id="table" title="Marks needed at each university">
          <p>
            The lowest marks that earn 4.00 grade points, the lowest that earn 3.00 or more, and the lowest that pass.
          </p>
          <GuideTable
            caption="Marks needed for 4.00, 3.00 and a pass at Pakistani universities"
            head={["University", "For 4.00", "For 3.00", "Pass"]}
            fit
          >
            {tables.map((t) => (
              <tr key={`${t.citySlug}/${t.slug}`}>
                <th scope="row" className="px-2 py-3 font-semibold sm:px-4">
                  <GuideLink href={routes.university(t.citySlug, t.slug)}>{t.label}</GuideLink>
                </th>
                <td className={cell}>{show(marksNeeded(t, t.scale))}</td>
                <td className={cell}>{show(marksNeeded(t, 3))}</td>
                <td className={cell}>{show(passMark(t))}</td>
              </tr>
            ))}
          </GuideTable>
          <GuideNote title="Your own result card comes first">
            <p>
              These are the tables shown on each university page on this site. A department or an older batch can follow
              a different one. Universities that publish no marks ranges are not listed: find them in the{" "}
              <GuideLink href={routes.universities()}>university list</GuideLink>.
            </p>
          </GuideNote>
        </GuideSection>

        <GuideSection id="patterns" title="Common patterns, and why they matter">
          <p>Where the top grade point starts:</p>
          <ul className="list-disc space-y-2 pl-6 marker:text-brand-700">
            {forFour.map((i) => (
              <li key={i.value}>
                <strong>{i.value} marks</strong> at {many(i.count)}
              </li>
            ))}
          </ul>
          <p>
            So do not compare GPAs from two universities as if they were the same measure. A high mark that earns 4.00
            in one place can earn less in another. When you apply somewhere with a percentage requirement, use your own
            university&rsquo;s rule; the <GuideLink href={routes.cgpaToPercentage()}>CGPA to percentage guide</GuideLink>{" "}
            explains how that works.
          </p>
        </GuideSection>

        <GuideSection id="to-gpa" title="From marks to GPA">
          <p>
            Find the grade points for each course in your university&rsquo;s table, multiply each by the course&rsquo;s
            credit hours, add them and divide by the total credit hours. The full method with an example is in{" "}
            <GuideLink href={routes.howToCalculateGpa()}>how to calculate GPA and CGPA</GuideLink>. To see which letter a
            result matches, read <GuideLink href={routes.guide("cgpa-meaning")}>what a 3.0, 3.33 or 3.67 CGPA means</GuideLink>.
          </p>
        </GuideSection>
      </ArticleLayout>
    </>
  );
}
