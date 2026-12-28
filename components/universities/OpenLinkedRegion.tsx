"use client";

import { useEffect } from "react";

/**
 * The regions on /universities start closed. This opens the one a link points
 * to, whether it was pressed on the page or came in with the address.
 */
export function OpenLinkedRegion() {
  useEffect(() => {
    const open = (hash: string) => {
      if (!hash.startsWith("#region-")) return;
      const details = document.getElementById(hash.slice(1))?.querySelector("details");
      if (details) details.open = true;
    };
    // A click, not only "hashchange": pressing the same link twice must reopen it.
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest('a[href^="#region-"]');
      if (link) open(link.getAttribute("href") ?? "");
    };
    const onHashChange = () => open(window.location.hash);

    onHashChange();
    document.addEventListener("click", onClick);
    window.addEventListener("hashchange", onHashChange);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, []);

  return null;
}
