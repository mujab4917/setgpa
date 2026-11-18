import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { guideAnswers } from "@/data/guide-answers";

/** Answers stay on the hub; links open the complete guide. */
export function QuickAnswers() {
  return (
    <section id="quick-answers" aria-labelledby="answers-heading" className="mb-12 scroll-mt-20 bg-brand-800 py-12 sm:mb-16 sm:py-16">
      <Container>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <h2 id="answers-heading" className="font-serif text-4xl font-semibold leading-tight tracking-[-0.025em] text-marker-200 sm:text-5xl">
            Quick answers
          </h2>
          <p className="max-w-lg text-base leading-relaxed text-brand-50 sm:text-lg">
            Get the answer here, then open the full guide for examples, formulas and tools.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-5">
          {guideAnswers.map((item, index) => (
            <article
              key={item.question}
              aria-labelledby={`quick-answer-${index}`}
              className={`flex min-w-0 flex-col rounded-2xl p-6 sm:p-7 ${index === 0 ? "bg-marker-200" : "bg-white"}`}
            >
              <h3 id={`quick-answer-${index}`} className="max-w-[25ch] font-serif text-2xl font-semibold leading-[1.2] tracking-[-0.015em] text-ink-900 [text-wrap:balance]">
                {item.question}
              </h3>
              <p className="mb-6 mt-4 text-base leading-[1.7] text-ink-700">{item.answer}</p>
              <div className="mt-auto border-t border-brand-800/15 pt-4">
                <Link
                  href={item.href}
                  className="-my-1 flex min-h-14 items-center justify-between gap-3 rounded-lg py-2 text-sm font-bold text-brand-800 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-800"
                >
                  <span>Read the guide: {item.guide}</span>
                  <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M5 12h14m-6-6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
