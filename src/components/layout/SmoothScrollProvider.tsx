"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { ScrollTrigger } from "@/lib/gsap-config";

let activeLenis: Lenis | null = null;

/** Lets pinned sections hand scroll ownership back to Lenis on release. */
export function getLenisInstance(): Lenis | null {
  return activeLenis;
}

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  // Align to hash anchors on same-page navigation. Next's <Link> uses
  // history.pushState for /#hash routes (no native hashchange event), so we
  // intercept same-pathname hash links in capture phase and let Lenis own the
  // jump. This keeps pinned ScrollTriggers intact and in sync with Lenis.
  useEffect(() => {
    const alignToHash = (hash: string) => {
      const id = decodeURIComponent(hash.replace(/^#/, ""));
      const target = id ? document.getElementById(id) : null;
      if (!target) return;

      ScrollTrigger.refresh();
      lenisRef.current?.resize();
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { immediate: true, force: true });
      } else {
        target.scrollIntoView({ behavior: "instant", block: "start" });
      }
    };

    const onHashClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const anchor = (e.target as HTMLElement).closest("a");
      if (!anchor?.href || anchor.target === "_blank" || anchor.hasAttribute("download")) return;

      let destination: URL;
      try {
        destination = new URL(anchor.href);
      } catch {
        return;
      }
      if (
        destination.origin !== window.location.origin ||
        destination.pathname !== window.location.pathname ||
        !destination.hash
      ) {
        return;
      }

      e.preventDefault();
      window.history.pushState(null, "", destination.href);
      alignToHash(destination.hash);
    };

    const onHashChange = () => alignToHash(window.location.hash);

    document.addEventListener("click", onHashClick, true);
    window.addEventListener("hashchange", onHashChange);
    return () => {
      document.removeEventListener("click", onHashClick, true);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, []);

  // Scroll to top on every route change, unless navigating to a hash anchor
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const id = decodeURIComponent(hash.replace(/^#/, ""));
      const target = id ? document.getElementById(id) : null;
      if (target) {
        ScrollTrigger.refresh();
        lenisRef.current?.resize();
        if (lenisRef.current) {
          lenisRef.current.scrollTo(target, { immediate: true, force: true });
        } else {
          target.scrollIntoView({ behavior: "instant", block: "start" });
        }
        return;
      }
    }

    if (lenisRef.current) {
      lenisRef.current.resize();
      lenisRef.current.scrollTo(0, { immediate: true, force: true });
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [pathname]);

  useEffect(() => {
    // Disable Lenis on pages using CSS scroll-snap
    const hasSnap = document.querySelector(".snap-section");
    if (hasSnap) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 2,
    });

    lenisRef.current = lenis;
    activeLenis = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Check for prefers-reduced-motion
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      lenis.destroy();
      lenisRef.current = null;
      activeLenis = null;
    }

    return () => {
      lenis.destroy();
      lenisRef.current = null;
      activeLenis = null;
    };
  }, [pathname]);

  return <>{children}</>;
}
