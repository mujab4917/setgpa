import type { ReactNode } from "react";

/** Centres page content and keeps a comfortable reading width on every screen. */
export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    // A page with data-wide-page on it widens the header, content and footer together.
    <div className={`mx-auto w-full max-w-[var(--container-max,72rem)] px-4 sm:px-6 ${className}`}>
      {children}
    </div>
  );
}
