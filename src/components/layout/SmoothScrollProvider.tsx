"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap-config";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

let activeLenis: Lenis | null = null;

export function getLenisInstance(): Lenis | null {
  return activeLenis;
}

export function scrollToTarget(target: HTMLElement | number, immediate = false) {
  const lenis = activeLenis;
  if (lenis) {
    lenis.scrollTo(target, {
      immediate,
      force: true,
      duration: immediate ? 0 : 1.1,
    });
    return;
  }

  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const behavior = immediate || prefersReducedMotion ? "auto" : "smooth";

  if (typeof target === "number") {
    window.scrollTo({ top: target, left: 0, behavior });
  } else {
    target.scrollIntoView({ behavior, block: "start" });
  }
}

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  // Align to hash anchors on same-page navigation. Next's <Link> uses
  // history.pushState for /#hash routes (no native hashchange event), so we
  // intercept same-pathname hash links in capture phase and let the active
  // scroll engine own the jump, keeping pinned ScrollTriggers in sync.
  useEffect(() => {
    const alignToHash = (hash: string, immediate = false) => {
      const id = decodeURIComponent(hash.replace(/^#/, ""));
      const target = id ? document.getElementById(id) : null;
      if (!target) return;

      ScrollTrigger.refresh();
      lenisRef.current?.resize();
      scrollToTarget(target, immediate);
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

  useIsomorphicLayoutEffect(() => {
    lenisRef.current = null;
    activeLenis = null;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      (document.documentElement.classList.contains("snap-active") &&
        document.querySelector(".snap-section"))
    ) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
    });

    lenisRef.current = lenis;
    activeLenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const update = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
      lenis.off("scroll", ScrollTrigger.update);
      lenis.destroy();
      if (lenisRef.current === lenis) lenisRef.current = null;
      if (activeLenis === lenis) activeLenis = null;
    };
  }, [pathname]);

  // Reset after the route's scroll engine has been created.
  useEffect(() => {
    const hash = window.location.hash;
    const id = hash ? decodeURIComponent(hash.replace(/^#/, "")) : "";
    const target = id ? document.getElementById(id) : null;

    lenisRef.current?.resize();
    scrollToTarget(target ?? 0, true);
    ScrollTrigger.refresh();
  }, [pathname]);

  return <>{children}</>;
}
