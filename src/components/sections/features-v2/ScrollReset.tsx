"use client";

import { useEffect } from "react";
import { ScrollTrigger } from "@/lib/gsap-config";
import { scrollToTarget } from "@/components/layout/SmoothScrollProvider";

export function scrollToHash(hash: string) {
  const id = decodeURIComponent(hash.replace(/^#/, ""));
  const target = id ? document.getElementById(id) : null;
  if (!target) return false;
  if (Math.abs(target.getBoundingClientRect().top) > 4) {
    scrollToTarget(target, true);
  }
  return true;
}

export function ScrollReset() {
  useEffect(() => {
    // Disable browser scroll restoration so we always start at top
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }

    const hash = window.location.hash;
    const timers: ReturnType<typeof setTimeout>[] = [];
    let cancelled = false;
    let userInteracted = false;
    let align: (() => void) | null = null;
    const stopOnInteraction = () => {
      userInteracted = true;
    };

    if (hash) {
      window.addEventListener("wheel", stopOnInteraction, { passive: true });
      window.addEventListener("touchstart", stopOnInteraction, { passive: true });
      window.addEventListener("keydown", stopOnInteraction);

      align = () => {
        if (cancelled || userInteracted || window.location.hash !== hash) return;
        scrollToHash(hash);
      };
      const refreshAndAlign = () => {
        if (cancelled || userInteracted || window.location.hash !== hash) return;
        ScrollTrigger.refresh();
        scrollToHash(hash);
      };

      // Let the scroll engine and pinned ScrollTriggers settle before jumping to the anchor
      requestAnimationFrame(() => requestAnimationFrame(refreshAndAlign));
      // Re-align whenever any component refreshes ScrollTrigger (pin spacers shift)
      ScrollTrigger.addEventListener("refresh", align);
      // Pin spacers can also change after fonts/images settle
      for (const delay of [150, 400, 800, 1200]) {
        timers.push(setTimeout(refreshAndAlign, delay));
      }
    } else {
      scrollToTarget(0, true);

      // Give the scroll engine and layout a frame to settle, then refresh triggers.
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    }

    // Handle bfcache (back/forward navigation restoring cached page)
    function onPageShow(e: PageTransitionEvent) {
      if (e.persisted) {
        const currentHash = window.location.hash;
        if (currentHash) {
          ScrollTrigger.refresh();
          scrollToHash(currentHash);
        } else {
          scrollToTarget(0, true);
          ScrollTrigger.refresh();
        }
      }
    }
    window.addEventListener("pageshow", onPageShow);

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
      window.removeEventListener("wheel", stopOnInteraction);
      window.removeEventListener("touchstart", stopOnInteraction);
      window.removeEventListener("keydown", stopOnInteraction);
      if (align) ScrollTrigger.removeEventListener("refresh", align);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, []);

  return null;
}
