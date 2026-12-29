"use client";

import { useEffect } from "react";
import { ScrollTrigger } from "@/lib/gsap-config";

/**
 * Kills all GSAP ScrollTrigger instances before a route change begins.
 *
 * GSAP's pin: true wraps elements in pin-spacer divs that React
 * doesn't know about. When React unmounts during navigation, it
 * calls removeChild on the wrong parent. By killing ScrollTriggers
 * on a capture-phase click (before navigation begins), the DOM is
 * restored before React touches it.
 *
 * Hash-only links on the current page (e.g. /#partners from /) are
 * NOT route changes: killing triggers there would tear down pin
 * spacers while leaving pinned sections' scroll state stranded.
 */
export function ScrollTriggerCleanup() {
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const target = e.target as HTMLElement;
      const anchor = target.closest("a");
      if (!anchor?.href) return;

      let destination: URL;
      try {
        destination = new URL(anchor.href);
      } catch {
        return;
      }

      // Same-page navigation (hash or query) keeps all pinned sections alive.
      if (destination.origin === window.location.origin && destination.pathname === window.location.pathname) {
        return;
      }

      ScrollTrigger.getAll().forEach((st) => st.kill());
    };

    // Capture phase runs before the event reaches the link
    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);

  return null;
}
