import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { guideAnswers } from "@/data/guide-answers";

/** Fold-out answers. All the text stays in the page; links open the full guide. */
export function QuickAnswers() {
  return (
    <section id="quick-answers" aria-labelledby="answers-heading" className="scroll-mt-20 bg-brand-50 py-12 sm:py-16">
      <Container className="grid gap-6 lg:grid-cols-[1fr_2fr] lg:items-start lg:gap-12">
        <div className="lg:sticky lg:top-24">
          <h2 id="answers-heading" className="font-serif text-2xl font-semibold text-ink-900 sm:text-4xl">
            Quick answers
          </h2>
          <p className="mt-2 max-w-sm text-ink-700">Get the answer here, then open the full guide for examples, formulas and tools.</p>
        </div>

        <div className="guide-faq space-y-3">
          {guideAnswers.map((item, index) => (
            <details key={item.question} open={index === 0} className="group rounded-2xl border border-ink-900/10 bg-white shadow-elevation-1 transition-[border-color,box-shadow] open:border-brand-600 open:shadow-elevation-2 hover:border-brand-600">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 sm:px-6 [&::-webkit-details-marker]:hidden">
                <h3 className="font-serif text-lg font-semibold leading-snug text-ink-900">{item.question}</h3>
                <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-800 transition-[transform,background-color,color] duration-300 group-open:rotate-180 group-open:bg-brand-800 group-open:text-white motion-reduce:transition-none">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </span>
              </summary>
              <div className="px-4 pb-5 sm:px-6">
                <p className="max-w-[75ch] leading-relaxed text-ink-700">{item.answer}</p>
                <Link href={item.href} className="mt-3 inline-block text-sm font-bold text-brand-700 underline underline-offset-4">
                  Read the guide: {item.guide}
                </Link>
              </div>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
