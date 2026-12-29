"use client";

import { useEffect, useLayoutEffect } from "react";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function SnapScrollActivator() {
  useIsomorphicLayoutEffect(() => {
    document.documentElement.classList.add("snap-active");
    return () => {
      document.documentElement.classList.remove("snap-active");
    };
  }, []);

  return null;
}
