import type { Metadata } from "next";
import Link from "next/link";

import { ArticleLayout } from "@/components/guides/ArticleLayout";
import { GuideFormula, GuideLink, GuideSection, GuideTable } from "@/components/guides/GuideParts";
import { JsonLd } from "@/components/seo/JsonLd";
import { computeCgpaExample, GUIDE_PUBLISHED, GUIDE_UPDATED, gpaVsCgpaFaq } from "@/data/guides";
import { universityPageContent } from "@/data/site-content";
import { routes } from "@/lib/routes";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/seo/schema";
import { buildPageMetadata } from "@/lib/seo/metadata";

/**
 * GUIDE -> /guides/gpa-vs-cgpa
 *
 * Targets "GPA vs CGPA", "difference between GPA and CGPA", "what is CGPA".
 * The one-sentence answer comes first, then a comparison table.
 */

const TITLE = "GPA vs CGPA: Difference, Formula and Examples";
const DESCRIPTION =
  "GPA is one semester, CGPA is every semester so far. A one-line answer, a comparison table, both formulas, a worked example and how the 4.0 and 10-point scales differ.";

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: routes.gpaVsCgpa(),
  type: "article",
  defaultImage: false,
});

const PATH = routes.gpaVsCgpa();

const TOC = [
  { id: "difference", label: "The difference" },
  { id: "comparison", label: "Side by side" },
  { id: "sgpa", label: "Where SGPA fits" },
  { id: "tgpa-agpa", label: "TGPA and AGPA" },
  { id: "example", label: "Example" },
  { id: "which-matters", label: "Which matters more" },
  { id: "scales", label: "4.0 vs 10-point" },
  { id: "good-gpa", label: "Is my GPA good?" },
];

export default function GpaVsCgpaPage() {
  const cgpa = computeCgpaExample();
  const lastSemester = cgpa.rows[cgpa.rows.length - 1];
  const before = cgpa.rows.slice(0, -1);
  const beforeCredits = before.reduce((s, r) => s + r.credits, 0);
  const cgpaBefore = before.reduce((s, r) => s + r.quality, 0) / beforeCredits;

  return (
    <>
      <JsonLd data={articleJsonLd({
              headline: "GPA vs CGPA: what is the difference?",
              description: DESCRIPTION,
              path: routes.gpaVsCgpa(),
              datePublished: GUIDE_PUBLISHED,
              dateModified: GUIDE_UPDATED,
            })} />
      <JsonLd data={breadcrumbJsonLd([
              { name: "Home", path: routes.home() },
              { name: "Guides", path: routes.guides() },
              { name: "GPA vs CGPA", path: routes.gpaVsCgpa() },
            ])} />

      <ArticleLayout
        title="GPA vs CGPA: what is the difference?"
        intro="GPA is your grade point average for one semester. CGPA is your cumulative grade point average across every semester you have completed."
        category="Basics"
        readingMinutes={4}
        updated={GUIDE_UPDATED}
        cover={{ art: "versus", tone: "marker" }}
        breadcrumbs={[
          { label: "Home", href: routes.home() },
          { label: "Guides", href: routes.guides() },
          { label: "GPA vs CGPA", href: PATH },
        ]}
        keyPoints={[
          "GPA covers one semester. CGPA covers every semester you have completed.",
          "SGPA usually means the same as GPA: a single semester.",
          "CGPA is what graduation, scholarships and applications usually look at.",
          "A CGPA is only meaningful with its scale: 3.5 out of 4.0 is high, 3.5 out of 10 is very low.",
          "A semester below your CGPA pulls it down; one above it pulls it up.",
        ]}
        toc={TOC}
        faq={gpaVsCgpaFaq}
        related={[routes.guide("cgpa-meaning"), routes.cgpaFullForm(), routes.sgpaToCgpa()]}
      >
        <GuideSection id="difference" title="GPA vs CGPA in one minute">
          <p>
            <strong>GPA</strong> (grade point average) answers &ldquo;how did I do this semester?&rdquo; It uses
            only the courses from that term.
          </p>
          <p>
            <strong>CGPA</strong> (cumulative grade point average) answers &ldquo;how am I doing overall?&rdquo; It
            combines every completed semester, weighted by credit hours. Some universities call the semester
            figure SGPA; it means the same as GPA here.
          </p>
          <p>
            The full form of GPA is grade point average, and the full form of CGPA is cumulative grade point average.
          </p>
          <GuideFormula>{universityPageContent.gpaFormula}</GuideFormula>
          <GuideFormula>{universityPageContent.cgpaFormula}</GuideFormula>
        </GuideSection>

        <GuideSection id="comparison" title="GPA and CGPA side by side">
          <div className="overflow-x-auto rounded-2xl border border-ink-900/10 bg-white">
            <table className="w-full min-w-[30rem] text-left text-base">
              <caption className="sr-only">Comparison of GPA and CGPA</caption>
              <thead className="bg-brand-800 text-sm text-white">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold" />
                  <th scope="col" className="px-4 py-3 font-semibold">
                    GPA
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    CGPA
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-900/8 text-ink-900">
                {[
                  ["Full name", "Grade point average", "Cumulative grade point average"],
                  ["Covers", "One semester", "All completed semesters"],
                  ["Changes", "Fresh each semester", "Moves a little every semester"],
                  ["Weighted by", "Credit hours of each course", "Credit hours of each semester"],
                  ["Scale", "Your university's scale", "The same scale"],
                  ["Often used for", "Semester results, probation checks", "Graduation, scholarships, applications"],
                ].map(([label, gpa, cgpaText]) => (
                  <tr key={label}>
                    <th scope="row" className="px-4 py-3 font-semibold">
                      {label}
                    </th>
                    <td className="px-4 py-3">{gpa}</td>
                    <td className="px-4 py-3">{cgpaText}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GuideSection>

        <GuideSection id="sgpa" title="Where SGPA fits in">
          <p>
            You will also see <strong>SGPA</strong>, the Semester Grade Point Average. It is the same measure as GPA
            here: one semester. So the real comparison is always one term (GPA or SGPA) against your whole degree
            so far (CGPA). The full forms and the 10-point and 4.0 scales are explained in{" "}
            <GuideLink href={routes.cgpaFullForm()}>CGPA full form and meaning</GuideLink>. To combine your
            semester results, use the <GuideLink href={routes.sgpaToCgpa()}>SGPA to CGPA calculator</GuideLink>.
            Studying at NUST? Its grade table differs from most others, so use the{" "}
            <GuideLink href={routes.university("islamabad", "nust")}>NUST GPA and CGPA calculator</GuideLink>.
          </p>
        </GuideSection>

        <GuideSection id="tgpa-agpa" title="TGPA vs CGPA and AGPA vs CGPA">
          <p>
            <strong>TGPA</strong> means term grade point average. It is the GPA of one term, so compare it with CGPA in
            the same way as GPA or SGPA.
          </p>
          <p>
            <strong>AGPA</strong> does not mean the same thing everywhere. Some universities use it for an annual GPA
            that covers one academic year. Check how your university defines it before you compare it with your CGPA.
          </p>
        </GuideSection>

        <GuideSection id="example" title="Example: how one semester moves your CGPA">
          <p>
            After two semesters ({before.map((s) => s.gpa.toFixed(2)).join(" and ")} GPA, {beforeCredits} credit
            hours in total) the CGPA is <strong className="text-ink-900">{cgpaBefore.toFixed(2)}</strong>. A third
            semester with a GPA of {lastSemester.gpa.toFixed(2)} over {lastSemester.credits} credit hours is below
            that CGPA, so the CGPA falls to <strong className="text-ink-900">{cgpa.cgpa.toFixed(2)}</strong>.
          </p>
          <GuideTable caption="CGPA after each semester" head={["Semester", "GPA", "Credit hours"]}>
            {cgpa.rows.map((row) => (
              <tr key={row.name}>
                <th scope="row" className="px-4 py-3 font-semibold">
                  {row.name}
                </th>
                <td className="px-4 py-3 text-right tabular-nums">{row.gpa.toFixed(2)}</td>
                <td className="px-4 py-3 text-right tabular-nums">{row.credits}</td>
              </tr>
            ))}
            <tr className="bg-cream-100 font-bold">
              <th scope="row" className="px-4 py-3">
                CGPA
              </th>
              <td className="px-4 py-3 text-right tabular-nums">{cgpa.cgpa.toFixed(2)}</td>
              <td className="px-4 py-3 text-right tabular-nums">{cgpa.credits}</td>
            </tr>
          </GuideTable>
          <p>
            The step-by-step method is in{" "}
            <Link href={routes.howToCalculateGpa()} className="font-semibold text-brand-700 underline underline-offset-4">
              how to calculate GPA and CGPA
            </Link>
            .
          </p>
        </GuideSection>

        <GuideSection id="which-matters" title="Which matters more, GPA or CGPA?">
          <p>
            For most decisions that last beyond one semester (graduation requirements, scholarships, internships
            and applications) CGPA is the number people look at. GPA matters for each term&rsquo;s result and for
            checks such as probation. The exact thresholds are set by your university, so confirm them in your
            handbook.
          </p>
          <p>
            So if you ask which one is more important, the answer is usually CGPA, while a low GPA is still the early
            warning that your CGPA is about to fall.
          </p>
          <p>
            To plan ahead, use the{" "}
            <Link href={routes.targetPlanner()} className="font-semibold text-brand-700 underline underline-offset-4">
              target GPA calculator
            </Link>{" "}
            to find the GPA you need next semester to reach a chosen CGPA.
          </p>
        </GuideSection>
        <GuideSection id="scales" title="GPA and CGPA on the 4.0 and 10-point scales">
          <p>
            GPA and CGPA use the same scale at any one university. What changes between countries is the scale
            itself, so the same number can mean very different things.
          </p>
          <GuideTable caption="Common scales" head={["Scale", "Top grade", "Used in", "A result of 3.5 is"]}>
            {[
              ["4.0", "4.0", "Pakistan (most universities), the US, Canada", "Strong (about a B+ to A-)"],
              ["5.0", "5.0", "Uganda (for example Makerere)", "About a C+ (at Makerere)"],
              ["10-point", "10", "Many universities in India", "Very low"],
            ].map(([scale, top, where, meaning]) => (
              <tr key={scale}>
                <th scope="row" className="px-4 py-3 font-semibold">
                  {scale}
                </th>
                <td className="px-4 py-3 text-right tabular-nums">{top}</td>
                <td className="px-4 py-3">{where}</td>
                <td className="px-4 py-3">{meaning}</td>
              </tr>
            ))}
          </GuideTable>
          <p>
            In Pakistan, grade points for the same letter differ between universities: a B+ is 3.50 at NUST and 3.33
            at many others. Use your own university&rsquo;s table on its{" "}
            <GuideLink href={routes.universities()}>GPA calculator page</GuideLink>, and convert a 10-point CGPA with
            the <GuideLink href={routes.cgpaToPercentage()}>CGPA to percentage guide</GuideLink>.
          </p>
        </GuideSection>

        <GuideSection id="good-gpa" title="Is my GPA or CGPA good?">
          <p>
            There is no universal cut-off, but on a 4.0 scale these ranges are a useful guide:
          </p>
          <GuideTable caption="Rough meaning on a 4.0 scale" head={["GPA or CGPA", "Roughly", "Typically means"]}>
            {[
              ["3.67 to 4.00", "A- to A", "Top of the class; honours and scholarships are in reach"],
              ["3.00 to 3.66", "B to B+", "Strong; meets most scholarship and admission minimums"],
              ["2.00 to 2.99", "C to B-", "Passing; above the minimum many universities require to graduate"],
              ["Below 2.00", "Below C", "Often triggers a warning or probation; check your handbook"],
            ].map(([range, letter, meaning]) => (
              <tr key={range}>
                <th scope="row" className="px-4 py-3 font-semibold">
                  {range}
                </th>
                <td className="px-4 py-3">{letter}</td>
                <td className="px-4 py-3">{meaning}</td>
              </tr>
            ))}
          </GuideTable>
          <p>
            These are general bands, not your university&rsquo;s rules. For a specific number, read{" "}
            <GuideLink href={routes.guide("cgpa-meaning")}>what a 3.0, 3.33 or 3.67 CGPA means</GuideLink>, or see
            what you need next semester with the{" "}
            <GuideLink href={routes.targetPlanner()}>target GPA calculator</GuideLink>.
          </p>
        </GuideSection>
      </ArticleLayout>
    </>
  );
}
