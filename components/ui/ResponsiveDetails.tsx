"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

/**
 * A <details> that is OPEN in the server HTML and on wide screens, and starts
 * CLOSED on phones.
 *
 * Why: a long list or a long block of text is fine on a desktop but makes a
 * phone page many screens tall. Collapsing it on phones keeps the page short,
 * while the content stays in the HTML (a closed <details> still holds its
 * links and text, so search engines and screen readers read all of it, and
 * nothing is removed for desktop visitors).
 *
 * The collapse runs before the first paint, so there is no flash of the long
 * version. `summaryClassName` styles the tap target; add `sm:hidden` to it to
 * hide the summary on wide screens, where the content is simply shown.
 */
export function ResponsiveDetails({
  summary,
  children,
  className = "",
  summaryClassName = "",
  collapseBelow = 640,
}: {
  summary: ReactNode;
  children: ReactNode;
  className?: string;
  summaryClassName?: string;
  /** Viewport width in px under which the section starts closed. */
  collapseBelow?: number;
}) {
  const ref = useRef<HTMLDetailsElement>(null);

  useLayoutEffect(() => {
    if (ref.current && window.matchMedia(`(max-width: ${collapseBelow - 1}px)`).matches) {
      ref.current.open = false;
    }
  }, [collapseBelow]);

  return (
    <details ref={ref} open className={className}>
      <summary className={`cursor-pointer list-none [&::-webkit-details-marker]:hidden ${summaryClassName}`}>
        {summary}
      </summary>
      {children}
    </details>
  );
}
